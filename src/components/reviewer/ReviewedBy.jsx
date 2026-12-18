import { normalizeReviewer, reviewerDisplayName, formatDisplayDate, pickDate } from "@/lib/reviewer";

/**
 * One-line strip for blogs and service pages:
 * "Reviewed by: <name>" on the left, "Last updated on: <date>" on the right.
 */
export default function ReviewedBy({ reviewer: rawReviewer, lastUpdated, className = "" }) {
  const reviewer = normalizeReviewer(rawReviewer);
  const date = pickDate(lastUpdated);
  if (!reviewer && !date) return null;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-gray-200 py-2 text-sm text-gray-600 ${className}`}
    >
      <p>
        Reviewed by: <span className="font-semibold text-gray-900">{reviewerDisplayName(reviewer)}</span>
      </p>
      {date && (
        <p>
          Last updated on:{" "}
          <time dateTime={date.toISOString()} className="font-semibold text-gray-900">
            {formatDisplayDate(date)}
          </time>
        </p>
      )}
    </div>
  );
}
