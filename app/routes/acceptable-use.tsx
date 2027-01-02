import { pageMeta } from "@/lib/seo";
import AcceptableUsePolicy from "@/components/policy/AcceptableUsePolicy";
import type { Route } from "./+types/acceptable-use";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Acceptable Use Policy | Channex",
      description: "What is not allowed on the Channex platform and APIs, covering inventory and bookings, system integrity, messaging and content.",
    },
    location,
  );

export default AcceptableUsePolicy;
