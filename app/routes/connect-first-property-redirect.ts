import { redirect, type LoaderFunctionArgs } from "react-router";
import { INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";

// /connect-first-property and its .md mirror were folded into the integration
// guide. The target carries no fragment on purpose: browsers then keep the
// original one, and the guide still has an anchor for each old section.
export function loader({ request }: LoaderFunctionArgs) {
  const isMarkdown = new URL(request.url).pathname.replace(/\/$/, "").toLowerCase().endsWith(".md");
  throw redirect(isMarkdown ? `${INTEGRATION_GUIDE_PATH}.md` : INTEGRATION_GUIDE_PATH, 301);
}
