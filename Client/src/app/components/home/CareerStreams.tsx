"use client";

import React from "react";
import { Button } from "@/components/common/Button";
import StreamCard from "@/components/common/Cards/streamCard";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import {
  ArrowRightIcon,
  LaptopIcon,
  CodeIcon,
  StethoscopeIcon,
  HeartRateIcon,
  BusinessSuitCaseIcon,
  GraphUpIcon,
  PaintIcon,
  CropIcon,
} from "@/components/common/Icons";
import { useRouter } from "next/navigation";
import { useCmsHomepage } from "@/hooks/cms/useCmsHomepage";

const fallbackCareerStreams = [
  {
    id: 1,
    title: "Engineering & Technology",
    description: "3500 Colleges",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <LaptopIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <CodeIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
  },
  {
    id: 2,
    title: "Medical & Healthcare",
    description: "2400 Colleges",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <StethoscopeIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <HeartRateIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
  },
  {
    id: 3,
    title: "Management & Business",
    description: "2100 Colleges",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <BusinessSuitCaseIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <GraphUpIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
  },
  {
    id: 4,
    title: "Arts, Design & Humanities",
    description: "1900 Colleges",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <PaintIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <CropIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
  },
];

export default function CareerStreams() {
  const router = useRouter();
  const { streams } = useCmsHomepage();

  const headingTitle =
    streams?.title?.trim() ||
    "Find what you love. Build a career around it.";

  const descriptionText =
    streams?.paragraph?.trim() ||
    "Start your journey with the field that excites you most. Choose a stream you're passionate about and discover the perfect colleges, courses, exams, and career paths curated just for you.";

  const careerStreams = fallbackCareerStreams;

  const handleExploreAllStreams = () => {
    router.push("/exams");
  };

  return (
    <section className="w-full bg-[#F6F7FF] py-4 sm:py-16 px-4 sm:px-0">
      <div className="mx-auto">
        {/* Hero Section */}
        <ContentWrapper className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-50 mb-12 px-0 sm:px-10">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[519px]">
            <SectionHeading
              title={headingTitle}
              className=""
            />
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[458px] flex flex-col gap-[31px]">
            <SectionDescription>
              {descriptionText}
            </SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-2 px-5 py-[10px] rounded-[30px] font-poppins text-[16px] leading-[20px] w-fit"
              onClick={handleExploreAllStreams}
            >
              Explore All Streams
              <ArrowRightIcon width={24} height={24} fill="#faf9f6" />
            </Button>
          </div>
        </ContentWrapper>

        {/* Grid Container */}
        <ContentWrapper className="px-0 sm:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-16">
            {careerStreams.map((stream) => (
              <StreamCard
                key={stream.id}
                title={stream.title}
                description={stream.description}
                icon={stream.icon}
                className="w-full"
              />
            ))}
          </div>
        </ContentWrapper>
      </div>
    </section>
  );
}
