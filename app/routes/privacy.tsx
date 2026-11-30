import Header from "@/components/Header";
import Footer from "@/components/Footer";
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

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
          <PrivacyPolicy heading="h1" />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;
