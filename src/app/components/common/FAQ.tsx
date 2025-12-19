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
};

export default function FAQ({ questions = faqsDummyData }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="w-full py-16">
      <ContentWrapper className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-start px-10">
        {/* Left column – heading & description */}
        <div className="space-y-4 md:sticky md:top-24">
          <SectionHeading title="Frequently Asked Questions" />
          <SectionDescription className="max-w-[426px]">
            Find quick answers to the most common questions about admissions,
            courses, fees, placements, and campus facilities.
          </SectionDescription>
        </div>

        {/* Right column – FAQ list */}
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
      </ContentWrapper>
    </section>
  );
}
