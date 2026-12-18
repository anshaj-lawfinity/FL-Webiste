import { toClientCmsPage } from "@/lib/cmsClientPage";
import FactoryInterlinks from "@/components/cms/FactoryInterlinks";
import { getFactoryInterlinks } from "@/lib/factoryInterlinks";
// app/factory-licence-in-delhi/page.jsx

import FireNOCDelhiPage from "@/components/pages/FireNOCDelhiPage";
import { CmsLandingBoundary } from "@/components/cms/FactoryCmsJsonLd";
import RecentBlogsSection from "@/components/RecentBlogsSection";
import ReviewerFooter from "@/components/reviewer/ReviewerFooter";
import { buildLandingPageMetadata, getFactoryCmsLandingPage } from "@/lib/cms";

const LANDING_SLUG = "fire-noc-in-delhi";

// ISR: cache rendered page for 5 minutes instead of blocking on CMS every request.
export const revalidate = 300;

const fallbackMetadata = {
  title: "Fire NOC in Delhi, Apply & Renew Fire NOC Online in Delhi - Factorylicence",
  description:
    "Fire NOC in Delhi - Apply for Fire NOC in Delhi online with Delhi Fire Service. Check fire NOC requirements, apply for new or renewal Fire NOC in Delhi through a simple online process.",
  keywords: [
    "fire noc delhi",
    "online application for fire noc delhi",
    "fire noc delhi online",
    "fire noc requirement in delhi",
    "fire noc in delhi",
    "apply for fire noc delhi",
    "delhi fire noc renewal online apply",
    "delhi fire service noc",
    "fire noc apply online delhi",
  ],
  alternates: {
    canonical: "https://factorylicence.in/fire-noc-in-delhi",
  },
  openGraph: {
    title: "Fire NOC in Delhi, Apply & Renew Fire NOC Online in Delhi - Factorylicence",
    description:
      "Fire NOC in Delhi - Apply for Fire NOC in Delhi online with Delhi Fire Service. Check fire NOC requirements, apply for new or renewal Fire NOC in Delhi through a simple online process.",
    url: "https://factorylicence.in/fire-noc-in-delhi",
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
      <link rel="preload" as="image" href="/assets/fire-certificate-renewal-in-delhi.webp" fetchPriority="high" media="(min-width: 768px)" />
      <link rel="preload" as="image" href="/assets/fire-certificate-renewal-in-delhi-mobile.jpg" fetchPriority="high" media="(max-width: 767px)" />
      <FireNOCDelhiPage page={page} interlinks={interlinks} />
      <FactoryInterlinks groups={interlinks} variant="section" className="md:hidden" />
      <ReviewerFooter page={page} slug={LANDING_SLUG} />
      <RecentBlogsSection />
      <CmsLandingBoundary slug={LANDING_SLUG} page={page} />
    </>
  );
}
