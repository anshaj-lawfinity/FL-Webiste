// Reviewers are Lawfinity India experts; Factory Licence is operated by Lawfinity India.
const LAWFINITY_ORIGIN = "https://www.lawfinity.in";

/** CMS populates `reviewer` as an object; an unpopulated id or inactive reviewer arrives as a string/null. */
export function normalizeReviewer(reviewer) {
  if (!reviewer || typeof reviewer !== "object" || !reviewer.name) return null;
  return reviewer;
}

export function reviewerDisplayName(reviewer) {
  if (!reviewer) return "Team Factory Licence";
  return [reviewer.prefix, reviewer.name].filter(Boolean).join(" ");
}

const SOCIAL_KEYS = ["instagram", "facebook", "twitter", "linkedin"];

/** `[{ key, url }]` for the reviewer's filled-in, http(s) social links. */
export function reviewerSocialLinks(reviewer) {
  return SOCIAL_KEYS.map((key) => ({ key, url: reviewer?.socials?.[key] })).filter(
    ({ url }) => typeof url === "string" && /^https?:\/\//i.test(url)
  );
}

/** First valid date from the candidates, or null. */
export function pickDate(...candidates) {
  for (const value of candidates) {
    if (!value) continue;
    const d = new Date(value);
    if (Number.isFinite(d.getTime())) return d;
  }
  return null;
}

export function formatDisplayDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

/** schema.org Person for a reviewer. */
export function reviewerPersonSchema(reviewer) {
  if (!reviewer) return null;
  const person = {
    "@type": "Person",
    name: reviewer.name,
    ...(reviewer.prefix ? { honorificPrefix: reviewer.prefix } : {}),
    ...(reviewer.photo ? { image: reviewer.photo } : {}),
    ...(reviewer.designation ? { jobTitle: reviewer.designation } : {}),
    ...(reviewer.about ? { description: reviewer.about.slice(0, 500) } : {}),
    ...(reviewerSocialLinks(reviewer).length
      ? { sameAs: reviewerSocialLinks(reviewer).map(({ url }) => url) }
      : {}),
    worksFor: { "@type": "Organization", name: "Lawfinity", url: LAWFINITY_ORIGIN },
  };
  if (reviewer.qualifications?.length) {
    person.hasCredential = reviewer.qualifications.map((q) => ({
      "@type": "EducationalOccupationalCredential",
      name: q,
    }));
  }
  return person;
}

/**
 * WebPage JSON-LD carrying `reviewedBy` / `lastReviewed`. Returns null when there is no reviewer,
 * so we never claim an expert review that didn't happen.
 */
export function reviewedWebPageSchema({ url, name, reviewer, lastReviewed }) {
  const person = reviewerPersonSchema(normalizeReviewer(reviewer));
  if (!person || !url) return null;
  const date = pickDate(lastReviewed);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    ...(name ? { name } : {}),
    isPartOf: { "@id": "https://factorylicence.in/#website" },
    reviewedBy: person,
    ...(date ? { lastReviewed: date.toISOString().slice(0, 10), dateModified: date.toISOString() } : {}),
  };
}

/** JSON for a <script type="application/ld+json">, with `<` escaped so CMS text can't close the tag. */
export function toJsonLdScript(schema) {
  if (!schema) return null;
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
