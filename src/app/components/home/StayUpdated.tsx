import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import ExamCard from "@/components/common/Cards/examCard";

const examCards = [
  {
    tagLabel: "scholarship",
    statusLabel: "Closing Soon",
    title: "Minority 2025",
    subtitle: "Joint Entrance Examination Main\nRegistration Open",
    registrationLabel: "Registration",
    registrationDate: "15 March 2025",
    examDateLabel: "Exam Date",
    examDate: "3 Jun 2025",
    eligibility: "12th Pass / Appearing Students",
    collegesInfo: "200+ colleges accepting this exam",
  },
  {
    tagLabel: "Entrance Exam",
    statusLabel: "Open",
    title: "JEE Main 2025",
    subtitle: "Joint Entrance Examination Main\nRegistration Open",
    registrationLabel: "Registration",
    registrationDate: "15 March 2025",
    examDateLabel: "Exam Date",
    examDate: "3 Jun 2025",
    eligibility: "12th Pass / Appearing Students",
    collegesInfo: "200+ colleges accepting this exam",
  },
  {
    tagLabel: "fellowship",
    statusLabel: "Open",
    title: "National Fellowship Program",
    subtitle: "Funding for Graduate Studies\nRegistration Open",
    registrationLabel: "Registration",
    registrationDate: "20 April 2025",
    examDateLabel: "Interview Date",
    examDate: "15 July 2025",
    eligibility: "Postgraduate Students",
    collegesInfo: "50+ universities participating in this program",
  },
  {
    tagLabel: "internship",
    statusLabel: "Ongoing",
    title: "IIT Delhi",
    subtitle: "Get Hands-on Experience\nApplications Accepted",
    registrationLabel: "Application",
    registrationDate: "1 January 2025",
    examDateLabel: "Start Date",
    examDate: "1 March 2025",
    eligibility: "12th Pass / Appearing Students",
    collegesInfo: "200+ companies offering internships",
  },
];

export default function StayUpdated() {
  return (
    <section className="w-full bg-[#F6F7FF] py-16">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8 lg:px-12">
        {/* Hero Section */}
        <div className="mb-10 flex flex-col gap-10 lg:mb-12 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[600px]">
            <SectionHeading
              title="Stay Ahead of Every Deadline"
              className="text-[32px] leading-[40px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px]"
            />
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[358px] flex flex-col gap-[31px]">
            <SectionDescription>
              Track upcoming exams, results, and scholarship deadlines with live
              countdowns, eligibility info, and apply links.
            </SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-2 rounded-[30px] px-5 py-[10px] font-poppins text-[16px] leading-[20px] w-fit"
            >
              View All Updates
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="#faf9f6"
                />
              </svg>
            </Button>
          </div>
        </div>

        {/* Filters + Cards row (from Figma) */}
        <div className="space-y-6">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex h-10 items-center justify-center rounded-full bg-[#513392] px-6 text-sm font-poppins text-white shadow-sm">
              All
            </button>
            <button className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#E2E4E8] bg-white px-5 text-sm font-poppins text-[#767E92]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7FF] text-[10px]">
                🎓
              </span>
              Entrance Exams
            </button>
            <button className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#E2E4E8] bg-white px-5 text-sm font-poppins text-[#767E92]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7FF] text-[10px]">
                🎁
              </span>
              Scholarship
            </button>
            <button className="flex h-10 items-center justify-center gap-2 rounded-full border border-[#E2E4E8] bg-white px-5 text-sm font-poppins text-[#767E92]">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F6F7FF] text-[10px]">
                🏫
              </span>
              Admission
            </button>
          </div>

          {/* Cards */}
          <div className="mt-2 grid gap-4 overflow-x-auto pb-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-[#F6F7FF]">
            {examCards.map((card) => (
              <ExamCard key={card.title} {...card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
