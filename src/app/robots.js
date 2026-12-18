// AI agents and crawlers are explicitly welcome; only private paths are blocked.
const AI_AGENTS = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot", "Meta-ExternalAgent", "Bytespider", "Amazonbot",
];

export default function robots() {
  const baseUrl = "https://factorylicence.in";
  const disallow = ["/api/", "/admin/", "/thankyou"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_AGENTS, allow: ["/", "/llms.txt", "/api/mcp", "/.well-known/"], disallow },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
