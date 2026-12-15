import { toClientCmsPage } from "@/lib/cmsClientPage";
import FactoryInterlinks from "@/components/cms/FactoryInterlinks";
import { getFactoryInterlinks } from "@/lib/factoryInterlinks";
// app/factory-licence-in-delhi/page.jsx

import PollutionNOCHaryanaPage from "@/components/pages/PollutionNOCHaryanaPage";
import { CmsLandingBoundary } from "@/components/cms/FactoryCmsJsonLd";
import RecentBlogsSection from "@/components/RecentBlogsSection";
import ReviewerFooter from "@/components/reviewer/ReviewerFooter";
import { buildLandingPageMetadata, getFactoryCmsLandingPage } from "@/lib/cms";

const LANDING_SLUG = "pollution-noc-in-haryana";

// ISR: cache rendered page for 5 minutes instead of blocking on CMS every request.
export const revalidate = 300;

const fallbackMetadata = {
  title: "Pollution NOC in Haryana – Apply Online, Certificate & Fees",
  description:
    "Get pollution noc in haryana & noc from pollution control board in haryana. Apply online for factory, certificate, CTO & waste authorisation services.",
  keywords: [
   "pollution noc in haryana",
"noc pollution control board in haryana",
"pollution noc certificate in haryana",
"noc from pollution control board in haryana",
"cto pollution control board in haryana",
"pollution noc for factory in haryana",
"pollution noc Apply online in haryana",
"aluminium scrap management Haryana",
"aluminum scrape management",
"brass scrap management Haryana"  ,
"copper scrap management Haryana",
"iron and steel scrap management Haryana",
"metal scrap import license Haryana",
"paper waste management in Haryana",
"plastic waste management in Haryana",
"scrap import consultant Haryana",
"scrap import waste management in Haryana",
"scrap recycling & waste management Haryana",
"waste management scrap import Haryana",
"hazardous waste authorization Haryana",
"hazardous waste consultant Haryana",
"hazardous waste disposal authorization Haryana",
"hazardous waste handling permission Haryana",
"hazardous waste license Haryana",
"hazardous waste management authorisation Haryana",
"hazardous waste management authorization in Haryana",
"waste management authorization Haryana",
"bio medical waste authorization in Haryana",
"bio medical waste consultant in Haryana",
"bio medical waste license Haryana",
"biomedical waste authorization consultant Haryana",
"biomedical waste consultant Haryana",
"biomedical waste management authorization Haryana",
"biomedical waste permission Haryana",
"bmw authorization Haryana",
"clinic biomedical waste license Haryana",
"medical waste disposal authorization Haryana",
"medical waste recycling authorization Haryana",
  ],
  openGraph: {
    title: "Pollution NOC in Haryana – Apply Online, Certificate & Fees",
    description:
      "Get pollution noc in haryana & noc from pollution control board in haryana. Apply online for factory, certificate, CTO & waste authorisation services.",
    url: "https://factorylicence.in/pollution-noc-in-haryana",
    type: "website",
    siteName: "FactoryLicence.in",
  },
  alternates: {
    canonical: "https://factorylicence.in/pollution-noc-in-haryana",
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
      <link rel="preload" as="image" href="/assets/factory-pollution-certificate-in-haryana.webp" fetchPriority="high" media="(min-width: 768px)" />
      <link rel="preload" as="image" href="/assets/factory-pollution-certificate-in-haryana-mobile.jpg" fetchPriority="high" media="(max-width: 767px)" />
      <PollutionNOCHaryanaPage page={page} interlinks={interlinks} />
      <FactoryInterlinks groups={interlinks} variant="section" className="md:hidden" />
      <ReviewerFooter page={page} slug={LANDING_SLUG} />
      <RecentBlogsSection />
      <CmsLandingBoundary slug={LANDING_SLUG} page={page} />
    </>
  );
}
