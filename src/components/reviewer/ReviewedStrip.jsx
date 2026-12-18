import ReviewedBy from "./ReviewedBy";

/** Full-width "Reviewed by / Last updated on" strip for CMS-backed service pages. */
export default function ReviewedStrip({ page }) {
  return (
    <div className="w-full bg-white pt-6">
      <div className="max-w-7xl mx-auto px-4">
        <ReviewedBy reviewer={page?.reviewer} lastUpdated={page?.updatedAt || page?.publishedAt} />
      </div>
    </div>
  );
}
