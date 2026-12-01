import { reviewedWebPageSchema, toJsonLdScript } from "@/lib/reviewer";

/** WebPage JSON-LD with reviewedBy / lastReviewed. Renders nothing without an active reviewer. */
export default function ReviewedPageJsonLd({ url, name, reviewer, lastReviewed }) {
  const json = toJsonLdScript(reviewedWebPageSchema({ url, name, reviewer, lastReviewed }));
  if (!json) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
