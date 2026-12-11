// Trim a CMS landing page before it is handed to client components.
//
// Everything passed to a "use client" component is serialized into the page HTML
// (the Next.js payload visible in view-source). The CRM still returns the legacy
// per-section fields next to the unified `contentBody`; once `contentBody` exists
// the client only renders that (see FactoryCmsDomSync's `isUnifiedBody` branch),
// so the legacy fields just duplicate old copy in view-source.

const LEGACY_SECTION_KEYS = [
  "introduction",
  "whyNeeded",
  "benefits",
  "eligibilityCriteria",
  "documentsRequired",
  "steps",
  "timelines",
  "penalties",
];

// FactoryCmsDomSync's unified path still reads fee/pricing sections to inject a
// structured fee table, so any section matching this test is kept.
const FEE_SECTION_PATTERN = /fee|fees|pricing|price|cost|charge/i;

function sectionHeading(section) {
  return section?.heading || section?.subsectionTitle || section?.title || "";
}

function hasText(html) {
  return String(html || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim().length > 0;
}

export function toClientCmsPage(page) {
  if (!page || typeof page !== "object" || !page.content || typeof page.content !== "object") return page;
  // Pages still on the legacy separate-field format render from those fields: leave them alone.
  if (!hasText(page.content.contentBody)) return page;

  const content = { ...page.content };
  for (const key of LEGACY_SECTION_KEYS) {
    if (!(key in content)) continue;
    if (FEE_SECTION_PATTERN.test(`${key} ${sectionHeading(content[key])}`)) continue;
    delete content[key];
  }
  return { ...page, content };
}
