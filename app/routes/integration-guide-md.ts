import { guideIntro, guideSections, guideTitle, starterPrompt } from "@/data/integration-guide";
import { INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";
import { textResponse } from "@/lib/llm-text.server";
import { SITE_URL } from "@/lib/seo";

export function loader() {
  const sections = guideSections.map(({ title, intro, points, code, check, links }) =>
    [
      `## ${title}`,
      intro,
      points.map((p) => `- **${p.title}** ${p.text}`).join("\n"),
      code && `${code.label}:\n\n\`\`\`sh\n${code.text}\n\`\`\``,
      check && `**Check it works:** ${check}`,
      links.map(({ label, href }) => `- [${label}](${href.startsWith("/") ? SITE_URL + href : href})`).join("\n"),
    ].filter(Boolean).join("\n\n"),
  );
  return textResponse(`# ${guideTitle}\n\n${guideIntro}\n\nHuman version: ${SITE_URL}${INTEGRATION_GUIDE_PATH}\n\n## Starter prompt for an AI assistant\n\n\`\`\`text\n${starterPrompt}\n\`\`\`\n\n${sections.join("\n\n")}\n\nNext: [create a free staging account](https://staging.channex.io/), see the [overview](${SITE_URL}/start-integration) or [talk to the team](${SITE_URL}/contact).\n`);
}
