import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { SPAM_THRESHOLD, classifySpam } from "@/lib/spam.server";

const genuine = {
  firstName: "Anna",
  lastName: "Kowalski",
  email: "anna@example-pms.com",
  company: "Example PMS",
  message: "We run a property management system for about 200 hotels and want to connect to Booking.com.",
};

const classify = (input = {}, ctx = {}) => classifySpam({ ...genuine, ...input }, ctx);
const codes = (input = {}, ctx = {}) => classify(input, ctx).signals.map((s) => s.code);

describe("genuine enquiries", () => {
  test("an ordinary enquiry has no signals", () => {
    assert.deepEqual(classify(), { score: 0, spam: false, signals: [], reason: "" });
  });

  test("an empty or partial payload is accepted without throwing", () => {
    assert.equal(classifySpam({}).spam, false);
    assert.equal(classifySpam({ email: "not-an-email" }, { origin: null, host: null }).spam, false);
  });

  const allowed = [
    ["a free mailbox", { email: "anna@gmail.com" }],
    ["an all-caps surname", { lastName: "KOWALSKI" }],
    ["a two-part name", { firstName: "Maria Clara", lastName: "Maria Clara" }],
    ["a terse message", { message: "Integration?" }],
    ["a pasted URL", { message: "https://www.example-pms.com/product" }],
    ["a link in the message", { message: "Our product is at https://example-pms.com and we'd like a demo." }],
    ["a Cyrillic message without links", { message: "Мы разрабатываем систему управления отелем." }],
    ["a famous company on its own domain", { company: "Google", email: "anna@google.com" }],
    ["a long question about price", { message: "Hello, could you tell us the price for 300 hotels across Europe, including onboarding?" }],
  ];
  for (const [name, input] of allowed) {
    test(`${name} is not flagged`, () => assert.deepEqual(codes(input), []));
  }
});

describe("signals that quarantine on their own", () => {
  const cases = [
    ["bot-name-suffix", { lastName: "NoxUC" }, {}],
    ["opaque-message", { message: "WrtrMzpbOkjkACCuhg" }, {}],
    ["flood-test", { company: "Flood Test" }, {}],
    ["foreign-origin", {}, { origin: "https://spam.example", host: "channex.io" }],
    ["rate-limited", {}, { rateLimited: true }],
    ["turnstile-failed", {}, { turnstileFailed: true }],
  ];
  for (const [code, input, ctx] of cases) {
    test(code, () => {
      const verdict = classify(input, ctx);
      assert.deepEqual(verdict.signals.map((s) => s.code), [code]);
      assert.equal(verdict.spam, true);
      assert.ok(verdict.score >= SPAM_THRESHOLD);
    });
  }

  test("flood-test matches in any text field, with or without separators", () => {
    for (const field of ["firstName", "lastName", "company", "message"]) {
      for (const value of ["Flood Test", "floodtest", "flood_test", "FLOOD-TEST 7"]) {
        assert.ok(codes({ [field]: value }).includes("flood-test"), `${field}: ${value}`);
      }
    }
  });

  test("origin check tolerates www, case and a missing header", () => {
    assert.deepEqual(codes({}, { origin: "https://www.channex.io", host: "channex.io" }), []);
    assert.deepEqual(codes({}, { origin: "https://channex.io", host: "WWW.Channex.io" }), []);
    assert.deepEqual(codes({}, { origin: null, host: "channex.io" }), []);
    assert.deepEqual(codes({}, { origin: "https://spam.example", host: null }), []);
  });

  test("an unparseable origin is foreign", () => {
    const verdict = classify({}, { origin: "null", host: "channex.io" });
    assert.equal(verdict.spam, true);
    assert.equal(verdict.signals[0].detail, "unparseable");
  });
});

describe("signals that need corroboration", () => {
  const cases = [
    ["name-echo", { firstName: "RobertDrath", lastName: "JackDrath" }, {}],
    ["bare-brand-company", { company: "Google Inc.", email: "anna@gmail.com" }, {}],
    ["price-probe", { message: "Hola, quiero saber el precio" }, {}],
    ["cyrillic-links", { message: "Посмотрите наш сайт https://example.com" }, {}],
    ["duplicate", {}, { duplicate: true }],
  ];
  for (const [code, input, ctx] of cases) {
    test(`${code} alone is not spam`, () => {
      const verdict = classify(input, ctx);
      assert.deepEqual(verdict.signals.map((s) => s.code), [code]);
      assert.ok(verdict.score > 0 && verdict.score < SPAM_THRESHOLD);
      assert.equal(verdict.spam, false);
    });
  }

  test("two weak signals together reach the threshold", () => {
    const verdict = classify({ company: " GOOGLE ", email: "anna@GMAIL.com", message: "Hi, what is your price?" });
    assert.equal(verdict.score, SPAM_THRESHOLD);
    assert.equal(verdict.spam, true);
    assert.equal(verdict.reason, "bare-brand-company+2, price-probe+2");
  });

  test("a duplicate with one more signal is spam", () => {
    assert.equal(classify({ message: "Hello, your price?" }, { duplicate: true }).spam, true);
  });
});

test("a typical bot submission reports every signal", () => {
  const verdict = classifySpam({
    firstName: "RobertDrath",
    lastName: "JackDrathGM",
    email: "someone@gmail.com",
    company: "google",
    message: "Hi, I wanted to know your price",
  });
  assert.equal(verdict.spam, true);
  assert.equal(verdict.reason, "bot-name-suffix+4, name-echo+2, bare-brand-company+2, price-probe+2");
  assert.equal(verdict.score, 10);
});
