import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  ADDON_HOTEL_RATE,
  ADDON_VR_RATE,
  HOTEL_BASE_RATE,
  HOTEL_TIERS,
  PLATFORM_FEE,
  VR_BASE_RATE,
  VR_TIERS,
  estimateMonthlyCost,
  tierRate,
} from "@/data/pricing";

const cents = (n) => Math.round(n * 100) / 100;

// Per-line costs aren't rounded, so allow for floating-point noise.
function assertMoney(actual, expected, message) {
  assert.ok(Math.abs(actual - expected) < 0.005, `${message ?? "amount"}: expected ${expected}, got ${actual}`);
}

const schedules = [
  { name: "hotel", base: HOTEL_BASE_RATE, tiers: HOTEL_TIERS },
  { name: "vacation rental", base: VR_BASE_RATE, tiers: VR_TIERS },
];

describe("volume tiers", () => {
  const tiers = [
    { thresh: 10, rate: 8 },
    { thresh: 20, rate: 6 },
  ];

  test("uses the base rate below the first threshold", () => {
    assert.equal(tierRate(0, 10, tiers), 10);
    assert.equal(tierRate(9, 10, tiers), 10);
    assert.equal(tierRate(1000, 10, []), 10);
  });

  test("switches rate at the threshold itself and keeps the last tier beyond it", () => {
    assert.equal(tierRate(10, 10, tiers), 8);
    assert.equal(tierRate(19, 10, tiers), 8);
    assert.equal(tierRate(20, 10, tiers), 6);
    assert.equal(tierRate(1_000_000, 10, tiers), 6);
  });

  for (const { name, base, tiers } of schedules) {
    // tierRate walks the list in order, so an unsorted list gives wrong rates.
    test(`${name} tiers rise in volume and fall in price`, () => {
      assert.ok(tiers.length > 0);
      let previous = { thresh: 0, rate: base };
      for (const tier of tiers) {
        assert.ok(tier.thresh > previous.thresh, `threshold ${tier.thresh} is out of order`);
        assert.ok(tier.rate > 0 && tier.rate < previous.rate, `rate at ${tier.thresh} is not a discount`);
        previous = tier;
      }
    });
  }

  test("hotel and unit tiers are applied independently", () => {
    HOTEL_TIERS.forEach((tier, i) => {
      const before = i === 0 ? HOTEL_BASE_RATE : HOTEL_TIERS[i - 1].rate;
      assert.equal(estimateMonthlyCost(tier.thresh - 1, 1).hotelRate, before);
      const at = estimateMonthlyCost(tier.thresh, 1);
      assert.equal(at.hotelRate, tier.rate);
      assert.equal(at.unitRate, VR_BASE_RATE);
      assertMoney(at.hotelCost, tier.thresh * tier.rate);
    });
    VR_TIERS.forEach((tier, i) => {
      const before = i === 0 ? VR_BASE_RATE : VR_TIERS[i - 1].rate;
      assert.equal(estimateMonthlyCost(1, tier.thresh - 1).unitRate, before);
      const at = estimateMonthlyCost(1, tier.thresh);
      assert.equal(at.unitRate, tier.rate);
      assert.equal(at.hotelRate, HOTEL_BASE_RATE);
      assertMoney(at.unitCost, tier.thresh * tier.rate);
    });
  });

  test("hotels and units don't combine to reach a threshold", () => {
    const hotels = HOTEL_TIERS[0].thresh - 1;
    const units = VR_TIERS[0].thresh - 1;
    const cost = estimateMonthlyCost(hotels, units);
    assert.equal(cost.hotelRate, HOTEL_BASE_RATE);
    assert.equal(cost.unitRate, VR_BASE_RATE);
    assert.equal(cost.savings, 0);
  });
});

describe("add-on", () => {
  test("is off by default", () => {
    assert.equal(estimateMonthlyCost(50, 100).addonCost, 0);
    assert.deepEqual(estimateMonthlyCost(50, 100), estimateMonthlyCost(50, 100, false));
  });

  test("costs nothing without properties", () => {
    const cost = estimateMonthlyCost(0, 0, true);
    assert.equal(cost.addonCost, 0);
    assert.equal(cost.total, PLATFORM_FEE);
  });

  test("is charged per hotel and per unit on top of the channel manager", () => {
    const without = estimateMonthlyCost(20, 300);
    const withAddon = estimateMonthlyCost(20, 300, true);
    const expected = 20 * ADDON_HOTEL_RATE + 300 * ADDON_VR_RATE;
    assertMoney(withAddon.addonCost, expected);
    assert.equal(withAddon.total, cents(without.total + expected));
    assert.equal(withAddon.hotelCost, without.hotelCost);
    assert.equal(withAddon.unitCost, without.unitCost);
  });

  test("stays at its flat rate in discounted tiers", () => {
    const hotels = HOTEL_TIERS.at(-1).thresh;
    const units = VR_TIERS.at(-1).thresh;
    const cost = estimateMonthlyCost(hotels, units, true);
    assertMoney(cost.addonCost, hotels * ADDON_HOTEL_RATE + units * ADDON_VR_RATE);
    assert.equal(cost.savings, estimateMonthlyCost(hotels, units).savings);
  });
});

describe("totals", () => {
  test("an empty portfolio pays the platform fee", () => {
    const cost = estimateMonthlyCost(0, 0);
    assert.equal(cost.total, PLATFORM_FEE);
    assert.equal(cost.hotelCost, 0);
    assert.equal(cost.unitCost, 0);
    assert.equal(cost.savings, 0);
  });

  test("adds the platform fee and both per-property charges", () => {
    const cost = estimateMonthlyCost(100, 200);
    assert.equal(cost.total, cents(PLATFORM_FEE + 100 * HOTEL_BASE_RATE + 200 * VR_BASE_RATE));
  });

  test("applies the tier rate to every property and reports the saving", () => {
    const hotel = HOTEL_TIERS[1];
    const unit = VR_TIERS[0];
    const hotels = hotel.thresh + 7;
    const units = unit.thresh + 3;
    const cost = estimateMonthlyCost(hotels, units, true);
    const expected =
      PLATFORM_FEE + hotels * hotel.rate + units * unit.rate + hotels * ADDON_HOTEL_RATE + units * ADDON_VR_RATE;
    assert.equal(cost.total, cents(expected));
    assertMoney(cost.savings, hotels * (HOTEL_BASE_RATE - hotel.rate) + units * (VR_BASE_RATE - unit.rate));
  });

  test("is rounded to whole cents", () => {
    for (const { thresh } of VR_TIERS) {
      for (let units = thresh; units < thresh + 50; units++) {
        const { total } = estimateMonthlyCost(3, units, true);
        assert.equal(total, Number(total.toFixed(2)));
      }
    }
  });

  // Worked examples at the published prices. Update them with any price change.
  test("matches worked examples at the published prices", () => {
    assert.equal(estimateMonthlyCost(100, 0).total, 830); // 130 + 100 × 7
    assert.equal(estimateMonthlyCost(500, 0).total, 3130); // 130 + 500 × 6
    assert.equal(estimateMonthlyCost(0, 2000).total, 1030); // 130 + 2000 × 0.45
    assert.equal(estimateMonthlyCost(10, 100, true).total, 370); // 130 + 2 × (70 + 50)
  });
});
