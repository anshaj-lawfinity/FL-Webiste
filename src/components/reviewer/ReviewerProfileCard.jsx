import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { normalizeReviewer, reviewerDisplayName, reviewerSocialLinks } from "@/lib/reviewer";

const SOCIAL_ICONS = {
  instagram: { label: "Instagram", Icon: FaInstagram },
  facebook: { label: "Facebook", Icon: FaFacebookF },
  twitter: { label: "Twitter", Icon: FaTwitter },
  linkedin: { label: "LinkedIn", Icon: FaLinkedinIn },
};

/** "About the reviewer" profile shown at the end of a blog. Renders nothing without a reviewer. */
export default function ReviewerProfileCard({ reviewer: rawReviewer, className = "" }) {
  const reviewer = normalizeReviewer(rawReviewer);
  if (!reviewer) return null;

  const name = reviewerDisplayName(reviewer);
  const paragraphs = (reviewer.about || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const socials = reviewerSocialLinks(reviewer);
  const hasExperience = reviewer.yearsOfExperience != null;
  const hasQualifications = reviewer.qualifications?.length > 0;

  return (
    <section
      aria-labelledby="reviewer-card-title"
      className={`overflow-hidden rounded-xl border border-gray-200 bg-white ${className}`}
    >
      <div className="border-b border-gray-200 bg-gray-50 px-5 py-3 md:px-6">
        <h2 id="reviewer-card-title" className="text-sm font-semibold uppercase tracking-wide text-gray-600">
          About the reviewer
        </h2>
      </div>

      <div className="p-5 md:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex min-w-0 items-center gap-4 md:gap-5">
          {reviewer.photo ? (
            // Reviewer photos come from the CMS and may be on any host, so next/image's remotePatterns can't cover them.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={reviewer.photo}
              alt={name}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-20 w-20 shrink-0 rounded-full border border-gray-200 object-cover md:h-28 md:w-28"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gray-100 text-3xl font-semibold text-gray-500 md:h-28 md:w-28"
            >
              {reviewer.name[0]}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-xl font-semibold text-gray-900 md:text-2xl">{name}</p>
            {reviewer.designation && <p className="mt-0.5 text-sm text-gray-700 md:text-base">{reviewer.designation}</p>}
            <p className="mt-1 text-sm text-gray-500">Lawfinity</p>
            {socials.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {socials.map(({ key, url }) => {
                  const { label, Icon } = SOCIAL_ICONS[key];
                  return (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} on ${label}`}
                        title={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        <Icon size={16} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {(hasExperience || hasQualifications) && (
          <div className="border-t border-gray-200 pt-4 md:w-2/5 md:shrink-0 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <dl className="space-y-3">
                {hasExperience && (
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-gray-500">Experience</dt>
                    <dd className="mt-0.5 font-semibold text-gray-900">
                      {reviewer.yearsOfExperience}+ year{reviewer.yearsOfExperience === 1 ? "" : "s"}
                    </dd>
                  </div>
                )}
                {hasQualifications && (
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-gray-500">Qualifications</dt>
                    <dd className="mt-0.5 font-semibold text-gray-900">{reviewer.qualifications.join(", ")}</dd>
                  </div>
                )}
              </dl>
          </div>
        )}
        </div>

        {paragraphs.length > 0 && (
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-gray-700 md:text-base">
            {paragraphs.map((p, i) => (
              <p key={i} className="whitespace-pre-line">{p}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
