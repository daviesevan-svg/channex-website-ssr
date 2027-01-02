import { Link } from "react-router";
import { policies, type PolicyPath } from "@/data/legal";

const PolicyNavigation = ({ current }: { current: PolicyPath }) => (
  <nav aria-label="Terms and policies" className="no-print border-b border-border">
    <ul className="grid grid-cols-2 gap-x-4 text-[15px] font-medium sm:flex sm:flex-wrap sm:gap-x-8">
      {policies.map(({ path, name }) => (
        <li key={path}>
          <Link
            to={path}
            prefetch="intent"
            aria-current={path === current ? "page" : undefined}
            className={`-mb-px block border-b-2 py-2.5 transition sm:py-3-colors ${
              path === current ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default PolicyNavigation;
