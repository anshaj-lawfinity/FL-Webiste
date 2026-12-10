import ReviewerProfileCard from "./ReviewerProfileCard";
import ReviewedPageJsonLd from "./ReviewedPageJsonLd";
import { normalizeReviewer } from "@/lib/reviewer";

/** Reviewer profile card + reviewedBy JSON-LD for a CMS-backed service page. Renders nothing without a reviewer. */
export default function ReviewerFooter({ page, slug }) {
  if (!normalizeReviewer(page?.reviewer)) return null;
  return (
    <>
      <ReviewedPageJsonLd
        url={`https://factorylicence.in/${slug}`}
        name={page.seo?.metaTitle || page.seo?.title || page.title}
        reviewer={page.reviewer}
        lastReviewed={page.updatedAt || page.publishedAt}
      />
      <div className="max-w-7xl mx-auto px-4 pb-10">
        <ReviewerProfileCard reviewer={page.reviewer} />
      </div>
    </>
  );
}
