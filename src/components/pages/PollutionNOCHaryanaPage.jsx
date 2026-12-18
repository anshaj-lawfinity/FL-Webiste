"use client";

import { Suspense, useState } from "react";
import { RiTimeLine } from "react-icons/ri";
import { AiOutlineEdit } from "react-icons/ai";
import TH from "@/components/TH";
import { HiOfficeBuilding } from "react-icons/hi";
import { FaCalculator } from "react-icons/fa";

import {
  FaQuestionCircle,
  FaCheckCircle,
  FaUserCheck,
  FaFileAlt,
  FaListOl,
  FaClock,
  FaExclamationTriangle,
  FaIndustry,
} from "react-icons/fa";
import FaqSectionPollutionHaryana from "@/components/FaqSectionPollutionHaryana"; // You can rename this if needed
import BreadcrumbNav from "@/components/BreadcrumbNav";
import StateFaqCTA from "@/components/StateFaqCTA";
import HeroRotatingBackground from "@/components/HeroRotatingBackground";
import { PAGE_IMAGES } from "@/lib/heroBackgrounds";
import ContactFormModal from "@/components/ContactFormModal";
import ContactForm from "@/components/ContactForm";
import ContactFormBlogs from "@/components/ContactFormBlogs";
import HeroVideoSection from "@/components/HeroVideoSection";
import ReviewedStrip from "@/components/reviewer/ReviewedStrip";
import PollutionFeeCalculatorHaryana from "@/components/PollutionFeeCalculatorHaryana";
import Link from "next/link";
import { CMS_RICH_TEXT_CLASS } from "@/components/cms/FactoryCmsDomSync";
import { normalizeCmsBodyHtml, getCmsBreadcrumbs } from "@/lib/cms";
import FactoryInterlinks from "@/components/cms/FactoryInterlinks";

export default function PollutionNocLicenceHaryanaPage({ page, interlinks = [] }) {
  const [showPopup, setShowPopup] = useState(false);
  // CMS breadcrumbs take priority — same source FactoryCmsDomSync uses client-side,
  // rendered here up front so it doesn't flash from the hardcoded trail on load.
  const cmsBreadcrumbs = getCmsBreadcrumbs(page);
  const breadcrumbItems = cmsBreadcrumbs.length
    ? cmsBreadcrumbs
    : [
        { label: "Home", href: "/" },
        { label: "Pollution NOC Registration in Haryana" },
      ];
  const heroBackgroundAlts = [
    "Factory Pollution Certificate in Haryana",
    "Pollution Certificate Apply Online in Haryana",
    "Pollution Noc in Haryana",
  ];

  // CMS-driven hero + body — same fields FactoryCmsDomSync applies client-side.
  // Rendering them server-side here means the initial HTML already matches what
  // used to only appear after the client DOM sync ran (no more flash/mismatch).
  const content = page?.content || {};
  const hero = content.hero || {};
  const heroTitle =
    hero.headline || hero.heading || page?.mainHeading || page?.title ||
    "Pollution NOC & Waste Management Authorization Consultant in Haryana";
  const heroSubtitle =
    hero.subtext || page?.seo?.description ||
    "Ensure safety compliance and secure Pollution Department clearance for your building or business in Haryana with expert Pollution NOC assistance.";
  const cmsBodyHtml = content.contentBody ? normalizeCmsBodyHtml(content.contentBody) : "";

  return (
    <div>
      {/* Hero Section */}
      <section className="relative text-white md:py-0 py-20 md:px-0 px-4 mt-20 overflow-hidden">
        <HeroRotatingBackground
          alts={heroBackgroundAlts}
          images={PAGE_IMAGES.pollutionNocHaryana.hero}
        />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 md:px-0 md:py-12 relative z-20">
          <div className="md:w-1/2">
            <BreadcrumbNav items={breadcrumbItems} placement="hero" />
            <h1 className="text-4xl md:text-5xl font-semibold md:mb-6 mb-2">
              {heroTitle}
            </h1>
            <p
              className="md:text-lg md:mb-6 mb-4 text-justify text-gray-50"
              dangerouslySetInnerHTML={{ __html: heroSubtitle }}
            />
            <button
              onClick={() => setShowPopup(true)}
              className="bg-white text-[#7A3EF2] font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
            >
              Get Started
            </button>
          </div>

          <div className="md:w-1/2 w-full">
            <ContactForm />
          </div>
        </div>
      </section>
      <HeroVideoSection />
      <ReviewedStrip page={page} />
      {/* Main Content */}

      <section className="max-w-7xl mx-auto md:py-10 py-4 md:px-0 px-4 grid md:grid-cols-4 gap-10 text-gray-800 relative">
        <div className="md:col-span-3 space-y-14">
          <Section id="calc">
            <PollutionFeeCalculatorHaryana />
          </Section>

          {cmsBodyHtml ? (
            <div
              id="cms-unified-body"
              className={CMS_RICH_TEXT_CLASS}
              dangerouslySetInnerHTML={{ __html: cmsBodyHtml }}
            />
          ) : (
          <>
          <Section
            id="what-is"
            title={
              <>
                <FaIndustry className="inline mr-2" />
                Pollution NOC In Haryana Registration
              </>
            }
          >
            <p className="text-justify mb-4">
              Without a <span className="-400 px-1">pollution NOC in Haryana</span>, a factory cannot be established or run. The <span className="-400 px-1">NOC pollution control board in Haryana</span>, or Haryana State Pollution Control Board (HSPCB), granted this licence in order to guarantee that the industry will not negatively impact the environment. Under the Water (Prevention & Control of Pollution) Act of 1974 and the Air (Prevention & Control of Pollution) Act of 1981, there are two NOCs: Consent to Establish (CTE) and Consent to Operate (CTO) that you need to obtain before establishing and operating a business.
            </p>
            <p className="text-justify">
              Hire Factorylicence.in and ensure your Pollution NOC in Haryana with our comprehensive support. We also help the <span className="-400 px-1">CTO pollution control board in Haryana</span>. Get in touch with our consultant right now!
            </p>
          </Section>

          <Section
            id="why-required"
            title={
              <>
                <FaQuestionCircle className="inline mr-2" />
                Why Pollution NOC In Haryana Important?
              </>
            }
          >
            <p className="text-justify mb-4">
              Pollution NOC for factory in Haryana is important because it is the licence that ensures that your business activity will not cause any harm to the surrounding environment by polluting it in any way. IF your factory is found running without a pollution NOC certificate in Haryana, then it will face legal charges, penalties, being court prosecuted, and even in some cases being shut down.
            </p>
            <p className="text-justify">
              Through the expert assistance of Factorylicence.in getting the <span className="-400 px-1">NOC from Pollution Control Board in Haryana</span> will become easy. Register your query now!
            </p>
          </Section>

          <Section
            id="benefits"
            title={
              <>
                <FaCheckCircle className="inline mr-2" />
                Benefits Of Pollution NOC In Haryana
              </>
            }
          >
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li className="text-justify">
                <strong>Legal Safeguard</strong>: Pollution NOC protects your business from
                regulatory penalties and legal actions, ensuring operations
                remain uninterrupted.
              </li>
              <li className="text-justify">
                <strong>Credibility and Compliance</strong>: Holding a valid NOC enhances
                business reputation, proving your commitment to sustainability
                and legal adherence.
              </li>
              <li className="text-justify">
                <strong>Access to Other Approvals</strong>: It is a prerequisite for obtaining
                <span className="-400 px-1">factory licenses</span>, building plan approvals and financial grants.
              </li>
              <li className="text-justify">
                <strong>Sustainability Goals</strong>: Helps implement eco-friendly practices,
                waste management systems and pollution control measures.
              </li>
              <li className="text-justify">
                <strong>Tender Eligibility</strong>: Required for participation in major
                government or institutional tenders, giving your business a
                competitive edge.
              </li>
            </ul>
            <p className="text-justify">
              Factorylicence.in is one of the best legal service providers in Haryana. Our expert assistance
              can help you obtain all the <Link href="/factory-licence-in-haryana" className="text-blue-600 underline">Factory license</Link> you need to set up and operate a factory in
              Haryana.
            </p>
          </Section>

          <Section
            id="eligibility"
            title={
              <>
                <FaUserCheck className="inline mr-2" />
                Eligibility Criteria For Pollution NOC In Haryana
              </>
            }
          >
            <p className="text-justify mb-4">
              Any unit in Haryana that discharges effluents, emits air
              pollutants or handles hazardous substances must obtain a Pollution
              NOC. This includes industries under red, orange and green
              categories as classified by HSPCB, construction projects over a certain size, healthcare
              units and even some hospitality establishments.
            </p>
            <h3 className="text-xl font-bold text-gray-800 mb-4">HSPCB Classification:</h3>
            <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-800">
              <li>The white category industries have a pollution index of up to 20.</li>
              <li>For green, it is 21-40</li>
              <li>For orange, it is 41-59</li>
              <li>For red, it is 60 or above</li>
            </ul>
            <p className="text-justify mb-4">
              Industries under the green, orange, and red categories are needed to apply for Consent to Establish and Consent to Operate under the Air and Water Act, while the industries falling under the white category just need to notify with an Understanding within 30 days from the Establishment of business to NOC pollution control board in Haryana.
            </p>
            <p className="font-semibold text-[#7A3EF2] mt-4">
              Call us to get a Pollution NOC certificate in Haryana!
            </p>
          </Section>

          <Section
            id="documents"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Documents Required For Pollution NOC In Haryana
              </>
            }
          >
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li className="text-justify">
                KYC documents of the applicant (Pan, Aadhaar, Voter ID, Passport, etc.)
              </li>
              <li className="text-justify">Email ID and mobile number of the applicant</li>
              <li className="text-justify">
                Address proof of unit (electricity bill/property documents)
              </li>
              <li className="text-justify">
                Project Report including process flow (Showing capital investment in Land & Plant Machinery)
              </li>
              <li className="text-justify">Site layout plan and land ownership documents</li>
              <li className="text-justify">List of raw materials and finished goods</li>
              <li className="text-justify">Details of water consumption and waste generation</li>
              <li className="text-justify">Authorisation for hazardous waste (if applicable)</li>
              <li className="text-justify">Consent application form (as per HSPCB format)</li>
              <li className="text-justify">Affidavits/Undertakings as prescribed</li>
            </ul>
          </Section>

          <Section
            id="cte-before-starting"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Consent to Establish (CTE) – Before Starting Operations
              </>
            }
          >
            <p className="text-justify mb-4">
              Consent to Establish (CTE) is an obligatory environmental approval issued by the State
              Pollution Control Board (SPCB) that permits an industry or project to establish a new facility
              or extend an existing one. This consent is necessary before any construction activity,
              installation of machinery, or operation that may cause pollution.
            </p>
            <p className="text-justify mb-6">
              The Government of India has made it compulsory to obtain CTE to ensure that a project
              takes sufficient measures to control pollution right from the planning stage itself. By obtaining
              CTE, it becomes possible to avoid damaging the environment, achieve sustainable
              development, and comply with the relevant environmental laws.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Document list for the CTE:</h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-800">
              <li className="text-justify">Covering letter clearly describing the business/industry & activities.</li>
              <li className="text-justify">PAN card of the owner/authorised person.</li>
              <li className="text-justify">Aadhar card of the owner/authorised person.</li>
              <li className="text-justify">GST Certificate (if applicable).</li>
              <li className="text-justify">Copy of the sale deed/rent agreement/lease deed (land proof).</li>
              <li className="text-justify">MOA/AOA or partnership deed (if company/partnership).</li>
              <li className="text-justify">Layout plan of the unit showing processing, utilities, and control devices.</li>
              <li className="text-justify">Schematic diagram or process diagram.</li>
              <li className="text-justify">Detailed manufacturing process description.</li>
              <li className="text-justify">Details of water & wastewater balance.</li>
              <li className="text-justify">Details of material balance.</li>
              <li className="text-justify">Land-use classification certificate.</li>
              <li className="text-justify">Auditor's certificate (CA certificate).</li>
              <li className="text-justify">Groundwater clearance certificate.</li>
              <li className="text-justify">Sewage Treatment Plant (STP) proposal (if applicable).</li>
              <li className="text-justify">Effluent Treatment Plant (ETP) proposal (if applicable).</li>
              <li className="text-justify">Air pollution control measures plan.</li>
              <li className="text-justify">Material Safety Data Sheets (MSDS) / risk assessment & emergency plan.</li>
              <li className="text-justify">Environmental Clearance (if applicable)</li>
            </ol>
          </Section>

          <Section
            id="cto-after-establishing"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Consent to Operate (CTO) – After Establishing Unit
              </>
            }
          >
            <p className="text-justify mb-4">
              Consent to Operate (CTO) is an approval from the State Pollution Control Board (SPCB) that
              allows an industry or establishment to start or continue its operations after fulfilling the
              environmental compliance requirements. CTO is issued only after checking that the unit is
              installed and functioning with the required pollution control measures.
            </p>
            <p className="text-justify mb-6">
              The purpose of the CTO is to ensure that the monitoring of emissions, effluents, and waste
              management practices is done continuously during the operational phase. The Government
              of India makes it mandatory to have a CTO to safeguard the health of the public and the
              environment by ensuring that industries operate in accordance with approved standards and
              conditions. Failure to have a CTO is considered a violation of the law for running a business
              that causes pollution.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Document list for the CTO:</h3>
            <ol className="list-decimal pl-6 space-y-2 text-gray-800">
              <li className="text-justify">Copy of the issued CTE.</li>
              <li className="text-justify">Details of actual products manufactured.</li>
              <li className="text-justify">Audited balance sheet.</li>
              <li className="text-justify">Effluent/wastewater analysis report.</li>
              <li className="text-justify">Pollution control equipment performance data.</li>
              <li className="text-justify">Site compliance certificate & declaration.</li>
            </ol>
          </Section>

          <Section
            id="bmw-authorisation"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Bio-Medical Waste Authorisation (BMW)
              </>
            }
          >
            <p className="text-justify mb-4">
              Bio-medical waste can be defined as any waste generated during the diagnosis, treatment, or immunisation of human or animal beings or during related research activities. Bio-medical waste may contain infectious agents and can be hazardous to health and the environment if not disposed of properly, especially in populated areas such as Haryana.

            </p>
            <p className="text-justify mb-6">
              To counter this problem, the Government of India has come up with the Bio-Medical Waste Management Rules, 2016, which state that all Healthcare Facilities and waste handlers must obtain the necessary authorisation. Healthcare facilities must obtain bio medical waste authorization in Haryana and biomedical waste management authorization haryana to be fully compliant with the rules. Healthcare facilities must also obtain BMW authorization haryana, along with bio medical waste license Haryana or clinic biomedical waste license Haryana, depending on the type of facility.

            </p>

            <p className="text-justify mb-6" >
              Hospitals, clinics, labs, and research institutions must also obtain biomedical waste permission Haryana, along with medical waste disposal authorization haryana and medical waste recycling authorization haryana.

            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Documents Required For Bio-Medical Waste Authorisation</h3>
            <p className="text-gray-800 mb-2">(For Hospitals, Nursing Homes, Labs, Clinics, Blood Banks, Veterinary, Pathology, etc.)</p>
            <ol className="list-decimal pl-6 space-y-2 text-gray-800">
              <li className="text-justify">Aadhaar & PAN of Owner</li>
              <li className="text-justify">GST Certificate</li>
              <li className="text-justify">Rent Agreement / Ownership proof</li>
              <li className="text-justify">BMW Agreement.</li>
            </ol>
          </Section>

          <Section
            id="hwm-authorisation"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Hazardous Waste Management Authorisation (HWM)
              </>
            }
          >
            <p className="text-justify mb-4">
              Hazardous waste refers to waste materials that are toxic, corrosive, flammable, reactive, or otherwise harmful to human health and the environment. Such waste is commonly generated by industries during manufacturing, processing, treatment, or disposal activities and requires careful handling to avoid pollution and health hazards.


            </p>
            <p className="text-justify mb-6">
              The Government of India has established the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016, which require industries and waste handlers to obtain the necessary approval before dealing with hazardous waste. Industries operating in the capital city are required to obtain hazardous waste management authorization haryana to ensure that they comply with environmental laws and standards. The hazardous waste management authorization haryana ensures that hazardous waste is identified, collected, stored, transported, treated, and disposed of in an environmentally sound manner.

            </p>
            <p className="text-justify mb-6">
              Industries are also required to obtain hazardous waste authorization haryana and, if necessary, hazardous waste disposal authorization haryana to dispose of waste in a safe manner using approved facilities. Additionally, industries are required to obtain hazardous waste handling permission haryana and a hazardous waste license haryana before commencing operations that involve hazardous waste.

            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Documents Required For Hazardous Waste Management Authorisation</h3>
            <p className="text-gray-800 mb-2">(For industries generating chemical waste, oil waste, sludge, paint waste, ETP sludge, etc.)</p>
            <ol className="list-decimal pl-6 space-y-2 text-gray-800">
              <li className="text-justify">UPPCB Application Form</li>
              <li className="text-justify">Consent to Operate (CTO)</li>
              <li className="text-justify">PAN, Aadhaar of Occupier</li>
              <li className="text-justify">GST Certificate</li>
              <li className="text-justify">Factory / Unit Registration</li>
              <li className="text-justify">Manufacturing process flow chart</li>
              <li className="text-justify">Hazardous waste category & quantity</li>
              <li className="text-justify">Waste storage area layout</li>
              <li className="text-justify">MSDS of chemicals</li>
              <li className="text-justify">Authorization letter</li>
              <li className="text-justify">
                Agreement with authorised waste recycler/disposer

              </li>
              <li className="text-justify">
                Annual return (Form-4)

              </li>
              <li className="text-justify">
                Site photographs

              </li>
              <li className="text-justify">
                CA certificate

              </li>



            </ol>
          </Section>

          <Section
            id="scrap-import-waste"
            title={
              <>
                <FaFileAlt className="inline mr-2" />
                Scrap Import Waste Management
              </>
            }
          >
            <p className="text-justify mb-4">
              Scrap import refers to the import of recyclable materials such as metal, paper, plastic, or
              electronic scrap for reuse, recycling, or recovery purposes. If not regulated properly, scrap
              imports may contain hazardous substances or non-compliant materials that can pose
              serious environmental and health risks.
            </p>
            <p className="text-justify mb-6">
              To regulate this, the Government of India, under the Hazardous and Other Wastes
              (Management and Transboundary Movement) Rules, 2016, requires importers to obtain a
              Scrap Import Authorisation from the concerned authority. This authorisation ensures that
              only permitted and safe scrap materials are imported, handled, stored, and processed in
              compliance with environmental norms, thereby preventing illegal dumping and promoting
              safe and sustainable recycling practices.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Documents Required for Scrap Import Authorisation</h3>
            <p className="text-gray-800 mb-2">(For import of metal scrap, plastic scrap, paper scrap, e-waste scrap, etc.)</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li className="text-justify">Application Form (SPCB / Online Portal)</li>
              <li className="text-justify">Import Export Code (IEC)</li>
              <li className="text-justify">Consent to Operate (CTO) from the State Pollution Control Board</li>
              <li className="text-justify">PAN Card of Importer / Company</li>
              <li className="text-justify">GST Registration Certificate</li>
              <li className="text-justify">Aadhaar & PAN of Proprietor / Directors / Partners</li>
              <li className="text-justify">Factory / Unit Registration Certificate</li>
              <li className="text-justify">Process flow chart for scrap utilisation</li>
              <li className="text-justify">Details of scrap type, category, and quantity to be imported</li>
              <li className="text-justify">Valid Chartered Engineer Certificate (from exporting country)</li>
              <li className="text-justify">Pre-shipment Inspection Certificate (PSIC), if applicable</li>
              <li className="text-justify">Layout plan of scrap storage and processing area</li>
              <li className="text-justify">Authorisation letter (if application filed through a consultant)</li>
              <li className="text-justify">Agreement with authorised recycler/processor (if applicable)</li>
              <li className="text-justify">Previous import details (if any)</li>
              <li className="text-justify">Site photographs of the factory and storage area</li>
              <li className="text-justify">CA Certificate for financial details</li>
            </ul>
          </Section>

          <Section
            id="steps"
            title={
              <>
                <FaListOl className="inline mr-2" />
                Step-by-Step Process For Pollution NOC Apply Online In Haryana
              </>
            }
          >
            <p className="text-justify mb-4">
              You have to go to the HSPCB website to register for the Pollution NOC in Haryana and fill out the online form according to the classification of HSPCB. Applying for the Pollution NOC in Haryana can be frustrating, so to help you, we have given the steps below. Just follow these steps:
            </p>
            <ol className="list-decimal pl-6 space-y-4 text-gray-800 mb-6">
              <li className="text-justify">
                <strong>Registration & Application</strong>: Register as a new user on the HSPCB's OCMMS portal and submit your application for CTE or CTO.
              </li>
              <li className="text-justify">
                <strong>Document Submission</strong>: Attach required documents, including:
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>CA Certificate.</li>
                  <li>Site plan & Schematic diagram.</li>
                  <li>Details of raw materials, production process, water usage, and waste generation.</li>
                  <li>Proof of fee payment.</li>
                  <li>Registration documents (MoA/Partnership Deed).</li>
                </ul>
              </li>
              <li className="text-justify">
                <strong>Fee Payment</strong>: Pay the processing fee online, which varies by industry type and scale.
              </li>
              <li className="text-justify">
                <strong>Scrutiny & Inspection</strong>: HSPCB scrutinises the application; an inspection of your site follows.
              </li>
              <li className="text-justify">
                <strong>Approval/Rejection</strong>: If compliant, consent is granted; if incomplete, a show-cause notice is issued.
              </li>
              <li className="text-justify">
                <strong>Follow-up</strong>: Respond to notices and follow up with authorities to ensure a smooth process.
              </li>
            </ol>
            <img
              src={PAGE_IMAGES.pollutionNocHaryana.process}
              alt="Pollution Noc Process in Haryana"
              className="w-full h-auto rounded-lg shadow-md"
              loading="lazy"
              width={1200}
              height={800}
            />
          </Section>

          <Section
            id="fees"
            title={
              <>
                <FaCalculator className="inline mr-2" />
                Fees For Pollution NOC In Haryana?
              </>
            }
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Typical HSPCB Fee Range:</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-800 mb-6">
              <li>White Category: No fee</li>
              <li>Green Category: ₹5,000 – ₹15,000</li>
              <li>Orange Category: ₹10,000 – ₹50,000</li>
              <li>Red Category: ₹50,000 – ₹2,00,000</li>
            </ul>
            <p className="font-semibold text-gray-700">Note: Government fees are separate from consultancy charges.</p>
          </Section>

          <Section
            id="who-needs"
            title={
              <>
                <FaQuestionCircle className="inline mr-2" />
                Who Needs To Obtain The Pollution NOC In Haryana?
              </>
            }
          >
            <p className="text-justify mb-4">
              Every Industrial and commercial unit that generates emissions, effluents, or waste requires <span className="-400 px-1">NOC from pollution</span> control board in Haryana. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-800 mb-6">
              <li>The manufacturing units</li>
              <li>Health care establishments</li>
              <li>Traders</li>
              <li>E-waste management entities</li>
              <li>Solid waste management entities</li>
              <li>Hazardous waste management entities</li>
              <li>Battery waste management entities</li>
              <li>Plastic waste management entities</li>
              <li>Bio-medical waste management entities</li>
            </ul>
          </Section>

          <Section
            id="renewal"
            title={
              <>
                <RiTimeLine className="inline mr-2" />
                Renewal Process of Pollution NOC in Haryana
              </>
            }
          >
            <p className="text-justify mb-6">
              The Pollution NOC is issued for a limited period. You have to renew it before the expiry date to continue your operations legally. Failure in renewing the NOC on time will cause you penalties or suspension of operations.
            </p>

            <h3 className="text-xl font-bold text-gray-800 mb-4">When Should Pollution NOC Renewal Be Applied?</h3>
            <ul className="list-disc pl-6 space-y-2 text-gray-800 mb-8">
              <li className="text-justify">
                The renewal application should be filed at least 60 to 90 days before the expiry of the existing CTO.
              </li>
              <li className="text-justify">
                Operating with an expired NOC is treated as non-compliance, even if a renewal application is pending.
              </li>
            </ul>

            <h3 className="text-xl font-bold text-gray-800 mb-4">How To Apply For Pollution NOC Renewal In Haryana?</h3>
            <p className="text-justify mb-4">
              The renewal process of the Pollution NOC in Haryana is very similar to the process of registration for the Pollution NOC:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li className="text-justify">You have to log in to the HSPCB's OCMMS portal with the existing credentials you created when applying for the pollution NOC first time.</li>
              <li className="text-justify">Then select the already registered industrial unit</li>
              <li className="text-justify">And navigate to the CTO renewal service,</li>
              <li className="text-justify">Click on it and fill in the details they will ask.</li>
              <li className="text-justify">Upload required documents ( the documents would be the same as the required when registering for the first time.</li>
              <li className="text-justify">Just one copy of the existing CTO certificate will be required; otherwise, all the documents will be the same, like before.</li>
              <li className="text-justify">At last, pay the renewal fees.</li>
            </ul>
          </Section>

          <Section
            id="renewal-cost"
            title={
              <>
                <FaCalculator className="inline mr-2" />
                How much does It cost For Pollution NOC Renewal In Haryana?
              </>
            }
          >
            <p className="text-justify mb-4">
              The cost of Pollution NOC renewal is equal to or a percentage of the original CTO fee, based on:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-800">
              <li>Industry category (Red/Orange/Green)</li>
              <li>Capital investment</li>
              <li>Duration of renewal</li>
            </ul>
          </Section>

          <Section
            id="penalties"
            title={
              <>
                <FaExclamationTriangle className="inline mr-2 text-red-500" />
                Penalties
              </>
            }
          >
            <p className="text-justify">
              Failure to obtain or renew a Pollution NOC can lead to heavy fines, closure of operations, disconnection of utilities, and even prosecution under environmental laws. In Haryana, HSPCB is vigilant and often initiates action against defaulting units.
            </p>
          </Section>

          <Section
            id="timelines"
            title={
              <>
                <FaClock className="inline mr-2" />
                Timelines
              </>
            }
          >
            <ul className="list-disc pl-6 space-y-4 text-gray-800">
              <li className="text-justify">
                <strong>CTE (Consent to Establish)</strong>: 20 to 30 working days, depending on category and application completeness.
              </li>
              <li className="text-justify">
                <strong>CTO (Consent to Operate)</strong>: 45 to 60 working days, post successful inspection and documentation.
              </li>
              <li className="text-justify">
                <strong>Renewal</strong>: 30 to 60 working days, post successful inspection and documentation.
              </li>
            </ul>
          </Section>

          <Section
            id="choose-us"
            title={
              <>
                <FaQuestionCircle className="inline mr-2" />
                Why Choose us?
              </>
            }
          >
            <p className="text-justify">
              Factorylicence.in provides various services like guidance in obtaining a factory license, fire NOC, and pollution NOC. With our professional assistance, Document preparation, fees, and security processing and renewal process become easy. Contact us and get the benefits of our expert consultation during HSPCB inspections for smooth verification.
            </p>
          </Section>
          </>
          )}
        </div>

        {/* Sidebar Quick Links */}
        <aside className="hidden md:block">
          <div className="sticky top-24 space-y-4">
            <ContactFormBlogs />
            <div className="bg-white rounded-xl shadow-md p-6 space-y-4 border border-violet-100" hidden={interlinks.length > 0}>
              <h3 className="text-lg font-semibold text-[#7A3EF2] mb-2">
                Quick Links
              </h3>
              <nav className="space-y-3 text-sm text-gray-700">
                {[
                  {
                    label: "Calculator",
                    id: "calc",
                    icon: <FaCalculator className="inline mr-2" />,
                  },
                  {
                    label: "Introduction",
                    id: "what-is",
                    icon: <FaIndustry className="inline mr-2" />,
                  },
                  {
                    label: "Why It Is Needed",
                    id: "why-required",
                    icon: <FaQuestionCircle className="inline mr-2" />,
                  },
                  {
                    label: "Benefits",
                    id: "benefits",
                    icon: <FaCheckCircle className="inline mr-2" />,
                  },
                  {
                    label: "Eligibility Criteria",
                    id: "eligibility",
                    icon: <FaUserCheck className="inline mr-2" />,
                  },
                  {
                    label: "Documents Required",
                    id: "documents",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Consent to Establish (CTE)",
                    id: "cte-before-starting",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Consent to Operate (CTO)",
                    id: "cto-after-establishing",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Bio-Medical Waste Authorisation (BMW)",
                    id: "bmw-authorisation",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Hazardous Waste Management Authorisation (HWM)",
                    id: "hwm-authorisation",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Scrap Import Waste Management",
                    id: "scrap-import-waste",
                    icon: <FaFileAlt className="inline mr-2" />,
                  },
                  {
                    label: "Steps",
                    id: "steps",
                    icon: <FaListOl className="inline mr-2" />,
                  },
                  {
                    label: "Fees",
                    id: "fees",
                    icon: <FaCalculator className="inline mr-2" />,
                  },
                  {
                    label: "Who Needs NOC?",
                    id: "who-needs",
                    icon: <FaQuestionCircle className="inline mr-2" />,
                  },
                  {
                    label: "Renewal Process",
                    id: "renewal",
                    icon: <RiTimeLine className="inline mr-2" />,
                  },
                  {
                    label: "Renewal Fees",
                    id: "renewal-cost",
                    icon: <FaCalculator className="inline mr-2" />,
                  },
                  {
                    label: "Penalties",
                    id: "penalties",
                    icon: (
                      <FaExclamationTriangle className="inline mr-2 text-red-500" />
                    ),
                  },
                  {
                    label: "Timelines",
                    id: "timelines",
                    icon: <FaClock className="inline mr-2" />,
                  },
                  {
                    label: "Why Choose Us",
                    id: "choose-us",
                    icon: <FaQuestionCircle className="inline mr-2" />,
                  },
                  {
                    label: "FAQS",
                    id: "faqs",
                    icon: <FaQuestionCircle className="inline mr-2" />,
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      const el = document.getElementById(item.id);
                      if (el) {
                        const yOffset = -100;
                        const y =
                          el.getBoundingClientRect().top +
                          window.pageYOffset +
                          yOffset;
                        window.scrollTo({ top: y, behavior: "smooth" });
                      }
                    }}
                    className="cursor-pointer hover:text-[#7A3EF2] block text-left w-full"
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
            <FactoryInterlinks groups={interlinks} />
          </div>
        </aside>
      </section>

      {/* FAQs */}
      <BreadcrumbNav items={breadcrumbItems} placement="mobile" />
      <StateFaqCTA onClick={() => setShowPopup(true)} />
      <div>
        <FaqSectionPollutionHaryana />
      </div>

      {/* Contact Form Popup */}
      <ContactFormModal isOpen={showPopup} onClose={() => setShowPopup(false)} />
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <div id={id}>
      <h2 className="md:text-3xl text-2xl font-semibold text-[#7A3EF2] mb-4">{title}</h2>
      {children}
    </div>
  );
}
