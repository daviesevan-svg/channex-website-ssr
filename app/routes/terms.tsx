import { pageMeta } from "@/lib/seo";
import CustomerAgreement from "@/components/policy/CustomerAgreement";
import type { Route } from "./+types/terms";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Customer Agreement | Channex",
      description: "The Channex Customer Agreement: terms of service, fees, uptime, termination, liability and the Data Protection Addendum.",
    },
    location,
  );

export default CustomerAgreement;
