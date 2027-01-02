import { pageMeta } from "@/lib/seo";
import SecurityPolicy from "@/components/policy/SecurityPolicy";
import type { Route } from "./+types/security";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Security Policy | Channex",
      description: "How Channex protects platform data: EU hosting, encryption, access control, data retention and how to report a vulnerability.",
    },
    location,
  );

export default SecurityPolicy;
