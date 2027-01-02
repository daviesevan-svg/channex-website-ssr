import { pageMeta } from "@/lib/seo";
import PrivacyPolicy from "@/components/policy/PrivacyPolicy";
import type { Route } from "./+types/privacy";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Privacy Policy | Channex",
      description:
        "How Channex (channex.io) collects and uses personal data, including Google sign-in name, email and account ID, and how it is shared, stored and deleted.",
    },
    location,
  );

export default PrivacyPolicy;
