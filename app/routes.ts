import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/index.tsx"),
  // Generated from blogPosts + integrations data; public/sitemap.xml must not
  // exist or the static asset would shadow this route.
  route("sitemap.xml", "routes/sitemap.tsx"),
  // LLM-readable mirrors, generated from the same data the pages render from.
  // public/llms.txt must not exist (static assets shadow routes). Blog post
  // .md mirrors are served by workers/app.ts, not a route.
  route("llms.txt", "routes/llms-txt.ts"),
  route("pricing.md", "routes/pricing-md.ts"),
  route("integrations.md", "routes/integrations-md.ts"),
  route("about", "routes/about.tsx"),
  route("features", "routes/features.tsx"),
  route("integrations", "routes/integrations.tsx"),
  route("integrations/:slug", "routes/integrations.$slug.tsx"),
  route("contact", "routes/contact.tsx"),
  route("pricing", "routes/pricing.tsx"),
  route("start-integration", "routes/start-integration.tsx"),
  // Retired guide; 301s to /integration-guide and its .md mirror.
  route("connect-first-property", "routes/connect-first-property-redirect.ts"),
  route("connect-first-property.md", "routes/connect-first-property-redirect.ts", { id: "connect-first-property-md" }),
  route("integration-guide", "routes/integration-guide.tsx"),
  route("integration-guide.md", "routes/integration-guide-md.ts"),
  route("blog", "routes/blog.tsx"),
  route("blog/:slug", "routes/blog.$slug.tsx"),
  // Index of the legal documents. Old /policy#terms-style links are forwarded
  // in the browser, because the server never sees the fragment.
  route("policy", "routes/policy.tsx"),
  route("terms", "routes/terms.tsx"),
  // OAuth review fetches this URL directly and must see the privacy policy.
  route("privacy", "routes/privacy.tsx"),
  route("security", "routes/security.tsx"),
  route("acceptable-use", "routes/acceptable-use.tsx"),
  route("trust", "routes/trust.tsx"),
  // The calculator moved onto /pricing; 301 old links to it.
  route("pricing-calculator", "routes/pricing-calculator-redirect.ts"),
  // Removed page; 301 to /features so old links still land somewhere.
  route("comparison/siteminder", "routes/comparison-siteminder-redirect.ts"),
  // ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
