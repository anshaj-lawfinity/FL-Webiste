import { buildLlmsTxt, htmlToMarkdown, SITE_URL } from "@/lib/agentSite";

// Markdown representation of any page, served when a client sends
// "Accept: text/markdown" (the proxy rewrites those requests here).
export const dynamic = "force-dynamic";

// Render the HTML by calling this same Next server directly on localhost.
// Going through the public URL would pass back through Cloudflare, which
// blocks/502s server-originated requests. AGENT_MARKDOWN_ORIGIN can override.
function candidateOrigins(request) {
  const list = [];
  if (process.env.AGENT_MARKDOWN_ORIGIN) list.push(process.env.AGENT_MARKDOWN_ORIGIN);
  list.push(`http://127.0.0.1:${process.env.PORT || 3000}`);
  list.push(request.nextUrl.origin);
  return [...new Set(list)];
}

async function fetchHtml(path, request) {
  for (const origin of candidateOrigins(request)) {
    try {
      const res = await fetch(new URL(path, origin), {
        headers: {
          Accept: "text/html",
          "x-agent-markdown-internal": "1",
        },
        redirect: "follow",
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      return res;
    } catch {
      // try next origin
    }
  }
  return null;
}

export async function GET(request) {
  const raw =
    request.headers.get("x-agent-markdown-path") || request.nextUrl.searchParams.get("path") || "/";
  const path = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";

  const headers = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
    "Cache-Control": "public, max-age=300",
    Link: `<${SITE_URL}${path}>; rel="canonical"`,
  };

  try {
    const res = await fetchHtml(path, request);

    if (res && (res.status === 404 || res.status === 410)) {
      return new Response(`# Page not found\n\nNo page exists at ${path}.\n\n${buildLlmsTxt()}`, { status: res.status, headers });
    }

    if (res && res.ok) {
      let md = htmlToMarkdown(await res.text(), SITE_URL);
      if (path === "/") md += `\n---\n\n${buildLlmsTxt()}`;
      return new Response(md, { status: 200, headers });
    }
  } catch {
    // fall through to the site summary
  }

  // Rendering failed: still answer in Markdown with the site overview.
  return new Response(`${buildLlmsTxt()}\n\nFull page: ${SITE_URL}${path}\n`, { status: 200, headers });
}
