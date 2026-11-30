import { buildLlmsTxt, htmlToMarkdown, SITE_URL } from "@/lib/agentSite";

// Markdown representation of any page, served when a client sends
// "Accept: text/markdown" (the proxy rewrites those requests here).
export const dynamic = "force-dynamic";

export const AGENT_INTERNAL_HEADER = "x-agent-markdown-internal";

export async function GET(request) {
  const raw = request.nextUrl.searchParams.get("path") || "/";
  const path = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";

  const headers = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "Cache-Control": "public, max-age=300",
    Link: `<${SITE_URL}${path}>; rel="canonical"`,
  };

  let res;
  try {
    res = await fetch(new URL(path, request.nextUrl.origin), {
      headers: { Accept: "text/html", "x-agent-markdown-internal": "1" },
      redirect: "follow",
      cache: "no-store",
    });
  } catch {
    return new Response("# Error\n\nThe page could not be rendered.\n", { status: 502, headers });
  }

  if (res.status === 404 || res.status === 410) {
    return new Response(`# Page not found\n\nNo page exists at ${path}.\n\n${buildLlmsTxt()}`, { status: res.status, headers });
  }

  const html = await res.text();
  let md = htmlToMarkdown(html, SITE_URL);
  if (path === "/") md += `\n---\n\n${buildLlmsTxt()}`;
  return new Response(md, { status: res.ok ? 200 : res.status, headers });
}
