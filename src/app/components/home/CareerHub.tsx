import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import CareerCard from "@/components/common/Cards/careerCard";

const marketingLogo =
  "http://localhost:3845/assets/45ee943941d519d6fb85cc54dc5b70a599f65af8.png";
const productLogo =
  "http://localhost:3845/assets/5c1893a80c50d8db19636c221e0367e2399a79df.png";
const centralCareerImage =
  "http://localhost:3845/assets/3c86ef64dfacf5c433261f2effedfd4d22a9c73a.png";
const bottomCareerImage =
  "http://localhost:3845/assets/23eef1103f4093545952638a672d55d1d7faae9e.png";
const topCareerImage =
  "http://localhost:3845/assets/ca9073a79f3fe816416b711421f139756aea3dee.png";
const companiesStrip =
  "http://localhost:3845/assets/076de0e6233eabaac1de4ff3457dafb9c970c874.png";
const companiesStrip2 =
  "http://localhost:3845/assets/f10cd1e374b59f1f7c2ee0abc742b92ab18d5b9a.png";
const companiesStrip3 =
  "http://localhost:3845/assets/c996c78e22a1214e75656a9044c000f7215c909e.png";
const accentZigzag =
  "http://localhost:3845/assets/fef517b857a13da6a4bb24fe135030b27581f054.svg";

const jobCards = [
  {
    id: 1,
    title: "Marketing Analyst",
    company: "Deloitte",
    logoUrl: marketingLogo,
    employmentType: "Full-time",
    workMode: "On-site",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Google",
    logoUrl: productLogo,
    employmentType: "Full-time",
    workMode: "Remote",
  },
];

export default function CareerHub() {
  return (
    <section className="w-full bg-gradient-to-br from-[#060b2e] via-[#20135f] to-[#5b2bbd] py-16 lg:py-20">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-12 px-4 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        {/* Left: Heading, description, CTA, and job cards */}
        <div className="flex-1 space-y-8 text-white">
          {/* Small pill label */}
          <div className="inline-flex items-center rounded-full border border-white/40 px-4 py-2">
            <span className="font-poppins text-[14px] leading-[20px]">
              Career Hub
            </span>
          </div>

          {/* Main heading */}
          <div className="">
            <SectionHeading
              title="Kick-start Your Career with Verified Opportunities"
              className="text-[32px] leading-[40px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px] text-[#faf9f6]"
              style={{
                color: "#faf9f6",
              }}
            />
          </div>

          {/* Description + CTA */}
          <div className="mt-4 flex flex-col gap-6 ">
            <SectionDescription className="text-[rgba(255,255,255,0.8)]">
              Explore internships, part-time roles, and graduate jobs curated
              from verified colleges and recruiters.
            </SectionDescription>
          </div>
          <Button
            variant="secondaryRound"
            size="md"
            className="mt-2 flex items-center gap-2 rounded-[30px] bg-white px-6 py-[10px] font-poppins text-[16px] leading-[20px] !text-[#162447]"
          >
            View All Opportunities
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                fill="#162447"
              />
            </svg>
          </Button>

          {/* Job cards */}
          <div className="mt-6 space-y-4">
            {jobCards.map((job) => (
              <CareerCard
                key={job.id}
                title={job.title}
                company={job.company}
                logoUrl={job.logoUrl}
                employmentType={job.employmentType}
                workMode={job.workMode}
              />
            ))}
          </div>
        </div>

        {/* Right: Career imagery collage */}
        <div className="relative flex-1">
          <div className="relative mx-auto grid max-w-[520px] gap-4 md:grid-cols-2 md:gap-6">
            {/* Left column: bottom career image + recruiters */}
            <div className="flex min-h-[540px] flex-col justify-end gap-4 md:gap-6">
              <div className="h-[220px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={bottomCareerImage}
                    alt="Healthcare professional"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4">
                <div className="w-full rounded-[12px] border border-white/20 bg-white/80 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <img
                      src={companiesStrip}
                      alt="Top recruiters group 1"
                      className="h-6 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip2}
                      alt="Top recruiters group 2"
                      className="h-5 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip3}
                      alt="Top recruiters group 3"
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                </div>
                <img
                  src={accentZigzag}
                  alt=""
                  className="h-[60px] w-auto max-w-full object-contain"
                />
              </div>
            </div>

            {/* Right column: top + central images */}
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="h-[190px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={topCareerImage}
                    alt="Students collaborating"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="h-[320px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={centralCareerImage}
                    alt="Professional at work"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
