import { toClientCmsPage } from "@/lib/cmsClientPage";
import FactoryInterlinks from "@/components/cms/FactoryInterlinks";
import { getFactoryInterlinks } from "@/lib/factoryInterlinks";
import FactoryLicenceUttarPradeshPage from "@/components/pages/FactoryLicenceUttarPradeshPage";
import { CmsLandingBoundary } from "@/components/cms/FactoryCmsJsonLd";
import RecentBlogsSection from "@/components/RecentBlogsSection";
import ReviewerFooter from "@/components/reviewer/ReviewerFooter";
import { buildLandingPageMetadata, getFactoryCmsLandingPage } from "@/lib/cms";

const LANDING_SLUG = "factory-licence-in-uttar-pradesh";

// ISR: cache rendered page for 5 minutes instead of blocking on CMS every request.
export const revalidate = 300;

const fallbackMetadata = {
  title: "Factory Licence in Uttar Pradesh – Online Renewal & Apply",
  description:
    "Factory License in Uttar Pradesh - Renew your factory licence online in Uttar Pradesh with ease. Learn about the process, requirements, and how to complete your factory licence renewal in Uttar Pradesh quickly and efficiently.",
  keywords: [
    "factory licence renewal online uttar pradesh",
    "factory licence in uttar pradesh",
  ],
  openGraph: {
    title: "Factory Licence in Uttar Pradesh – Online Renewal & Apply",
    description:
      "Factory License in Uttar Pradesh - Renew your factory licence online in Uttar Pradesh with ease. Learn about the process, requirements, and how to complete your factory licence renewal in Uttar Pradesh quickly and efficiently.",
    url: "https://factorylicence.in/factory-licence-in-uttar-pradesh",
    type: "website",
    siteName: "FactoryLicence.in",
    images: [
      {
        url: "https://factorylicence.in/assets/factory-license-up-og.jpg",
        width: 1200,
        height: 630,
        alt: "Factory Licence in Uttar Pradesh",
      },
    ],
  },
  alternates: {
    canonical: "https://factorylicence.in/factory-licence-in-uttar-pradesh",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export async function generateMetadata() {
  return buildLandingPageMetadata(LANDING_SLUG, fallbackMetadata);
}

export default async function Page() {
  // Server-rendered so the CMS body ships in the initial HTML — avoids the
  // hardcoded-then-CMS-content flash that the old client-only DOM sync caused.
  const [rawPage, interlinks] = await Promise.all([
    getFactoryCmsLandingPage(LANDING_SLUG),
    getFactoryInterlinks(`/${LANDING_SLUG}`),
  ]);
  const page = toClientCmsPage(rawPage);

  return (
    <>
      <link rel="preload" as="image" href="/assets/factories-act-license-in-up.webp" fetchPriority="high" media="(min-width: 768px)" />
      <link rel="preload" as="image" href="/assets/factories-act-license-in-up-mobile.jpg" fetchPriority="high" media="(max-width: 767px)" />
      <FactoryLicenceUttarPradeshPage page={page} interlinks={interlinks} />
      <FactoryInterlinks groups={interlinks} variant="section" className="md:hidden" />
      <ReviewerFooter page={page} slug={LANDING_SLUG} />
      <RecentBlogsSection />
      <CmsLandingBoundary slug={LANDING_SLUG} page={page} />
    </>
  );
}
