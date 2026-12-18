import { toClientCmsPage } from "@/lib/cmsClientPage";
import FactoryInterlinks from "@/components/cms/FactoryInterlinks";
import { getFactoryInterlinks } from "@/lib/factoryInterlinks";
// app/factory-licence-in-delhi/page.jsx

import FireNOCHaryanaPage from "@/components/pages/FireNOCHaryanaPage";
import { CmsLandingBoundary } from "@/components/cms/FactoryCmsJsonLd";
import RecentBlogsSection from "@/components/RecentBlogsSection";
import ReviewerFooter from "@/components/reviewer/ReviewerFooter";
import { buildLandingPageMetadata, getFactoryCmsLandingPage } from "@/lib/cms";

const LANDING_SLUG = "fire-noc-in-haryana";

// ISR: cache rendered page for 5 minutes instead of blocking on CMS every request.
export const revalidate = 300;

const fallbackMetadata = {
  title: "Fire NOC in Haryana, Apply & Renew Fire NOC Online in Haryana - Factorylicence",
  description:
    "Fire NOC in Haryana - Apply for Fire NOC in Haryana online, download Fire NOC certificate, and manage Fire NOC renewal in Haryana through a simple and secure online process.",
  keywords: [
    "fire noc in haryana",
    "download fire noc certificate haryana",
    "fire noc apply online haryana",
    "fire noc online haryana",
    "fire noc renewal haryana",
    "fire noc renewal haryana online",
    "online fire noc haryana",
    "renewal fire noc haryana",
  ],
  alternates: {
    canonical: "https://factorylicence.in/fire-noc-in-haryana",
  },
  openGraph: {
    title: "Fire NOC in Haryana, Apply & Renew Fire NOC Online in Haryana - Factorylicence",
    description:
      "Fire NOC in Haryana - Apply for Fire NOC in Haryana online, download Fire NOC certificate, and manage Fire NOC renewal in Haryana through a simple and secure online process.",
    url: "https://factorylicence.in/fire-noc-in-haryana",
    type: "website",
    siteName: "FactoryLicence.in",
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
      <link rel="preload" as="image" href="/assets/fire-noc-renewal-haryana.webp" fetchPriority="high" media="(min-width: 768px)" />
      <link rel="preload" as="image" href="/assets/fire-noc-renewal-haryana-mobile.jpg" fetchPriority="high" media="(max-width: 767px)" />
      <FireNOCHaryanaPage page={page} interlinks={interlinks} />
      <FactoryInterlinks groups={interlinks} variant="section" className="md:hidden" />
      <ReviewerFooter page={page} slug={LANDING_SLUG} />
      <RecentBlogsSection />
      <CmsLandingBoundary slug={LANDING_SLUG} page={page} />
    </>
  );
}

