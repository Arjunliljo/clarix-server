"use client";

import { useState } from "react";
import FAQCard from "@/components/common/Cards/FAQcard";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { faqsSectionedData, faqsDummyData } from "@/app/utilities/DummyData";
import ContentWrapper from "@/components/Ui/ContentWrapper";

const defaultDescription =
  "Find quick answers to the most common questions about admissions, courses, fees, placements, and campus facilities.";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQSection = {
  sectionTitle: string;
  questions: FAQItem[];
};

type FAQData = FAQItem[] | FAQSection[];

type FAQProps = {
  data?: FAQData;
  title?: string;
  description?: string;
};

export default function FAQ({
  data = faqsSectionedData,
  title = "Frequently Asked Questions",
  description = defaultDescription,
}: FAQProps) {
  // Auto-detect if data is sectioned (has sectionTitle) or flat (just question/answer)
  const isSectioned = data.length > 0 && "sectionTitle" in data[0];

  const sections = isSectioned ? (data as FAQSection[]) : undefined;
  const questions = !isSectioned ? (data as FAQItem[]) : undefined;

  const initialOpenIndexes: { [key: string]: number | null } = !isSectioned
    ? { flat: 0 }
    : sections && sections.length > 0 && sections[0].questions.length > 0
    ? { "section-0": 0 }
    : {};

  const [openIndexes, setOpenIndexes] = useState<{
    [key: string]: number | null;
  }>(initialOpenIndexes);

  const toggleIndex = (sectionKey: string, index: number) => {
    setOpenIndexes((current) => ({
      ...current,
      [sectionKey]: current[sectionKey] === index ? null : index,
    }));
  };

  return (
    <section className="w-full md:py-16 py-2 bg-[#FDFDFD]">
      <ContentWrapper className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-start ">
        {/* Left column – heading & description */}
        <div className="space-y-4 md:sticky top-0">
          <SectionHeading title={title} />
          <SectionDescription className="max-w-[426px]">
            {description}
          </SectionDescription>
        </div>

        {/* Right column – FAQ list */}
        <div className="space-y-3">
          {!isSectioned
            ? // Render flat array
              questions?.map((item, index) => {
                const isOpen = openIndexes["flat"] === index;
                return (
                  <FAQCard
                    key={item.question}
                    item={item}
                    isOpen={isOpen}
                    onToggle={() => toggleIndex("flat", index)}
                  />
                );
              })
            : // Render sectioned data
              sections?.map((section, sectionIndex) => (
                <div
                  key={section.sectionTitle}
                  className="space-y-3 !bg-white p-1 md:p-5 border-rounded-md"
                >
                  <h3 className="font-helvetica font-medium text-[16px] md:text-[18px] lg:text-[20px] leading-[24px] tracking-[-0.4px] text-[var(--color-primary)] mb-2">
                    {section.sectionTitle}
                  </h3>
                  {section.questions.map((item, index) => {
                    const sectionKey = `section-${sectionIndex}`;
                    const isOpen = openIndexes[sectionKey] === index;
                    return (
                      <FAQCard
                        key={item.question}
                        item={item}
                        isOpen={isOpen}
                        onToggle={() => toggleIndex(sectionKey, index)}
                        isSectioned={true}
                      />
                    );
                  })}
                </div>
              ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
