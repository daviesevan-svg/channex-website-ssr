import { blogPosts } from "@/data/blogPosts";
import { textResponse, htmlToMarkdown } from "@/lib/llm-text.server";
import { SITE_URL } from "@/lib/seo";

// htmlToMarkdown ends a tag at the first ">", even inside a quoted attribute
// such as class="[&>div]:p-5". Escape those so attributes can't leak as text.
function escapeAttributeBrackets(html: string) {
  return html.replace(/<[a-z][a-z0-9-]*(?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>]+))?)*\s*\/?>/gi, (tag) =>
    tag.slice(0, -1).replace(/>/g, "&gt;") + ">",
  );
}

// Markdown mirror of a blog post for LLMs/agents. Served for
// /blog/{slug}.md by the Worker entry — it can't be a React Router route
// because /blog/:slug is a component route and its param would swallow the
// .md suffix.
export function blogPostMarkdownResponse(pathname: string): Response | null {
  const match = pathname.match(/^\/blog\/(.+)\.md$/);
  if (!match) return null;

  const post = blogPosts.find((p) => p.slug === decodeURIComponent(match[1]));
  if (!post) return new Response("Not Found", { status: 404 });

  const md = [
    `# ${post.title}`,
    "",
    `> ${post.metaDescription || post.excerpt}`,
    "",
    `- Published: ${new Date(post.publishDate).toISOString().slice(0, 10)}`,
    ...(post.updatedDate ? [`- Updated: ${new Date(post.updatedDate).toISOString().slice(0, 10)}`] : []),
    `- Author: ${post.author.name}`,
    `- Category: ${post.category.name}`,
    `- Human version: ${SITE_URL}/blog/${post.slug}`,
    "",
    htmlToMarkdown(escapeAttributeBrackets(post.content)),
  ].join("\n");

  return textResponse(md);
}
