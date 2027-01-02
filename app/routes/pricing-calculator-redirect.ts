import { redirect } from "react-router";
import { CALCULATOR_PATH } from "@/data/pricing";

// The calculator now lives on /pricing. Keep the old URL working for search
// results and inbound links.
export function loader() {
  throw redirect(CALCULATOR_PATH, 301);
}
