"use client";

import { useState } from "react";
import FAQCard from "@/components/common/Cards/FAQcard";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { faqsDummyData } from "@/app/utilities/DummyData";
import ContentWrapper from "@/components/Ui/ContentWrapper";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  questions?: FAQItem[];
  variant?: "default" | "accordion";
};

export default function FAQ({
  questions = faqsDummyData,
  variant = "default",
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  // Accordion variant - single column layout
  if (variant === "accordion") {
    return (
      <section className="w-full">
        <div className="flex flex-col gap-6">
          {/* Heading & description */}
          <div className="space-y-4">
            <SectionHeading title="Frequently Asked Questions" />
            <SectionDescription className="max-w-full">
              Find quick answers to the most common questions about admissions,
              courses, fees, placements, and campus facilities.
            </SectionDescription>
          </div>

          {/* FAQ list */}
          <div className="space-y-3">
            {questions?.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <FAQCard
                  key={item.question}
                  item={item}
                  isOpen={isOpen}
                  onToggle={() => toggleIndex(index)}
                />
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Default variant - two column layout
  return (
    <section className="w-full py-4 md:py-24 px-[12px] md:px-0">
      <ContentWrapper className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-start !px-0">
        {/* Left column – heading & description */}
        <div className="space-y-4">
          <SectionHeading title="Frequently Asked Questions" />
          <SectionDescription className="max-w-[426px]">
            Find quick answers to the most common questions about admissions,
            courses, fees, placements, and campus facilities.
          </SectionDescription>
        </div>

        {/* Right column – FAQ list */}
        <div className="space-y-3 ">
          {questions?.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <FAQCard
                key={item.question}
                item={item}
                isOpen={isOpen}
                onToggle={() => toggleIndex(index)}
              />
            );
          })}
        </div>
      </ContentWrapper>
    </section>
  );
}
