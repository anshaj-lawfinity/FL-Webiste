"use client";

import { useState } from "react";
import { SEO_ASSETS } from "@/lib/heroBackgrounds";

const VISIBLE_PARAGRAPHS = 3;

const PARAGRAPHS = [
  <>
    If you are planning to set up a manufacturing plant in India, then obtaining a
    Factory Licence is the first step that needs to be taken. As per the
    requirements of the Factories Act, 1948, this licence is mandatory for any
    premises involved in the manufacturing activities, especially if you are using
    power and have employed 10 or more workers or in case you are operating
    without power but employing 20 or more people. The Factory Licence is issued
    by the Labour Department or the Chief Inspector of Factories of that particular
    state. It serves as the documented evidence that your premises meets all the
    criteria of health, safety, welfare and environmental standards mandated by the
    law.
  </>,
  <>
    Obtaining a Factory Licence is not just a mere paperwork exercise but involves
    a comprehensive review of the layout of the factory, it&apos;s safety measures,
    waste management system and compliance with various rules and regulations. It
    also depends on the nature of the facility, you may also need to complete the
    online fire safety certificate apply process as part of their overall
    regulatory compliance requirements. The licence may need to be renewed every
    year or within a stipulated time as per the requirements of the state. Ignoring
    these requirements shall lead to legal complications including penalties,
    fines etc. and in some case, say non-compliance to safety laws by not
    registering for fire NOC online registration can even lead to forced
    shutdowns.
  </>,
  <>
    If you have a factory registration certificate, it is a confirmation that you
    have a manufacturing facility that meets the various labour, safety, health
    and environmental regulations. A manufacturing license certificate and other
    pertinent government approvals will likely be necessary before businesses start
    operations, depending on their work. Depending on types of operations, under
    applicable laws an industrial authorization may also be required.
  </>,
  <>
    If you&apos;re new to factory applications or need advice regarding the entire
    factory licence application procedure, turning to experts can help you save on
    delays and complications. Therefore, you need to understand the factory license
    renewal process, which is equally important, and it makes sure that the
    compliances remain uninterrupted under the Factories Act and helps in
    prevention of legal penalties or operational shutdowns as well.
  </>,
  <>
    At Factorylicence.in, we take out all the guesswork from the licensing
    procedure. From preparing your application and handling inspections to ensuring
    the ongoing compliance, we help you to stay on the right track that aligns with
    the law so that you can focus on running and expanding your business peacefully
    and full of confidence.
  </>,
];

export default function FeatureCard() {
  const [expanded, setExpanded] = useState(false);
  const hasMore = PARAGRAPHS.length > VISIBLE_PARAGRAPHS;

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <img
            src={SEO_ASSETS.factoryLicenseRegistration}
            alt="Factory License Registration"
            className="rounded-3xl w-full h-auto object-cover"
            loading="lazy"
            width={800}
            height={600}
          />
        </div>

        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
            What You Need to Know About <br /> Factory Licence
          </h2>

          {PARAGRAPHS.slice(0, VISIBLE_PARAGRAPHS).map((paragraph, index) => {
            const isLastVisible = index === VISIBLE_PARAGRAPHS - 1;

            return (
              <p
                key={index}
                className="text-gray-500 mb-4 text-xs md:text-sm text-justify"
              >
                {paragraph}
                {/* Inline toggle at end of 3rd paragraph — not a separate line. */}
                {isLastVisible && !expanded && hasMore ? (
                  <>
                    {" "}
                    <button
                      type="button"
                      onClick={() => setExpanded(true)}
                      className="inline text-[#7A3EF2] font-semibold hover:underline"
                    >
                      Read More...
                    </button>
                  </>
                ) : null}
              </p>
            );
          })}

          {expanded
            ? PARAGRAPHS.slice(VISIBLE_PARAGRAPHS).map((paragraph, index) => (
                <p
                  key={VISIBLE_PARAGRAPHS + index}
                  className={`text-gray-500 text-xs md:text-sm text-justify ${
                    index === PARAGRAPHS.length - VISIBLE_PARAGRAPHS - 1
                      ? "mb-6"
                      : "mb-4"
                  }`}
                >
                  {paragraph}
                </p>
              ))
            : null}
        </div>
      </div>
    </div>
  );
}
