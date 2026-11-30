// Agent-facing site description (llms.txt, Markdown, MCP).
// Shared, agent-facing description of factorylicence.in.
// Used by /llms.txt, the Markdown content-negotiation route, the MCP server
// and its server card, so they all describe the site the same way.

export const SITE_URL = "https://factorylicence.in";
export const SITE_NAME = "FactoryLicence.in";
export const SITE_SUMMARY =
  "FactoryLicence.in is a Delhi-based compliance consultancy that helps manufacturers and businesses in India get factory licences, Fire NOCs, pollution NOCs (CTE/CTO) and building plan approvals, with a focus on Delhi, Haryana and Uttar Pradesh.";

export const CONTACT = {
  telephone: "+91 99107 74687",
  email: "info@factorylicence.in",
  address: "T-10, Pankaj Plaza, Pocket 7, Sector 12 Dwarka, New Delhi 110078, India",
  hours: "Monday to Saturday, 10:00 to 19:00 IST",
};

export const SERVICE_PAGES = [
  { path: "/factory-licence-in-delhi", title: "Factory Licence in Delhi", desc: "Registration and renewal of factory licences under the Factories Act in Delhi." },
  { path: "/factory-licence-in-haryana", title: "Factory Licence in Haryana", desc: "Factory licence registration, renewal and fees in Haryana." },
  { path: "/factory-licence-in-uttar-pradesh", title: "Factory Licence in Uttar Pradesh", desc: "Factory licence registration and renewal in Uttar Pradesh." },
  { path: "/fire-noc-in-delhi", title: "Fire NOC in Delhi", desc: "Fire NOC from Delhi Fire Services for factories, warehouses and commercial buildings." },
  { path: "/fire-noc-in-haryana", title: "Fire NOC in Haryana", desc: "Fire NOC applications and renewals in Haryana." },
  { path: "/fire-noc-in-uttar-pradesh", title: "Fire NOC in Uttar Pradesh", desc: "Fire NOC applications and renewals in Uttar Pradesh." },
  { path: "/pollution-noc-in-delhi", title: "Pollution NOC in Delhi", desc: "Consent to Establish / Operate (CTE/CTO) from DPCC." },
  { path: "/pollution-noc-in-haryana", title: "Pollution NOC in Haryana", desc: "CTE/CTO consent from HSPCB." },
  { path: "/pollution-noc-in-uttar-pradesh", title: "Pollution NOC in Uttar Pradesh", desc: "CTE/CTO consent from UPPCB." },
];

export const INFO_PAGES = [
  { path: "/", title: "Home", desc: "Overview of services, fee calculator and FAQs." },
  { path: "/about", title: "About Us", desc: "Who we are and how we work." },
  { path: "/contact", title: "Contact Us", desc: "Phone, email, office address and enquiry form." },
  { path: "/blogs", title: "Blog", desc: "Guides on factory licences, Fire NOC and pollution consent." },
  { path: "/payments", title: "Payments", desc: "Pay for services online." },
];

export const POLICY_PAGES = [
  { path: "/privacy-policy", title: "Privacy Policy" },
  { path: "/terms-conditions", title: "Terms and Conditions" },
  { path: "/refund-cancellation", title: "Refund and Cancellation" },
  { path: "/disclaimer", title: "Disclaimer" },
];

function linkLine(p) {
  return `- [${p.title}](${SITE_URL}${p.path === "/" ? "/" : p.path})${p.desc ? `: ${p.desc}` : ""}`;
}

export function buildLlmsTxt() {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SUMMARY}`,
    "",
    `Contact: ${CONTACT.telephone}, ${CONTACT.email}. Office: ${CONTACT.address}. Hours: ${CONTACT.hours}.`,
    "",
    "Any page on this site is also available as Markdown: send the request with `Accept: text/markdown`.",
    "",
    "## Services",
    "",
    ...SERVICE_PAGES.map(linkLine),
    "",
    "## Company",
    "",
    ...INFO_PAGES.map(linkLine),
    "",
    "## Agent tools",
    "",
    `- [MCP server](${SITE_URL}/api/mcp): Streamable HTTP MCP endpoint with tools to list services, estimate pollution consent fees and send an enquiry.`,
    `- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json): Metadata for the MCP server.`,
    "",
    "## Optional",
    "",
    ...POLICY_PAGES.map(linkLine),
    `- [Sitemap](${SITE_URL}/sitemap.xml): Every indexable URL, including blog posts.`,
    "",
  ].join("\n");
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', ndash: "-", mdash: "-", hellip: "..." };

function decodeEntities(s) {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

// Lightweight HTML -> Markdown for agent consumption. Not a full converter:
// it keeps headings, paragraphs, lists and links and drops everything else.
export function htmlToMarkdown(html, baseUrl = SITE_URL) {
  let title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
  const description = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || "";
  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];

  body = body
    .replace(/<(script|style|noscript|svg|iframe|template|header|nav|form|button)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<footer\b[\s\S]*?<\/footer>/gi, "");

  body = body
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${"#".repeat(Number(n))} ${t.replace(/<[^>]+>/g, "").trim()}\n\n`)
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, t) => {
      const text = t.replace(/<[^>]+>/g, "").trim();
      if (!text) return "";
      if (/^(javascript:|#)/i.test(href)) return text;
      let url = href;
      try { url = new URL(href, baseUrl).toString(); } catch {}
      return `[${text}](${url})`;
    })
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|div|section|article|ul|ol|li|tr|table|blockquote)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**")
    .replace(/<[^>]+>/g, "");

  const md = decodeEntities(body)
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\*\*\s*\*\*$/gm, "")
    .trim();

  title = decodeEntities(title).trim();
  const head = [title && `# ${title}`, description && `> ${decodeEntities(description)}`].filter(Boolean).join("\n\n");
  return `${head}\n\n${md}\n`;
}
