"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import { SearchIcon } from "@/components/common/Icons";
import { useJobs } from "@/hooks/job/useJobs";
import { useCmsCareerPage } from "@/hooks/cms/useCmsCareerpage";

export default function JoinOurTeamSection() {
  const router = useRouter();
  const { thirdSection } = useCmsCareerPage();
  const categories = thirdSection?.jobCategories && thirdSection.jobCategories.length > 0
    ? thirdSection.jobCategories
    : ["All", "Content Writer", "Data Research"];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { jobs, isLoading } = useJobs({
    search: searchQuery,
  });

  if (thirdSection?.enabled === false) return null;

  return (
    <section id="open-roles" className="bg-[#f6f7ff] py-20">
      <ContentWrapper className="flex flex-col gap-[30px] items-center">
        <div className="flex flex-col gap-[30px] items-center text-center max-w-[746px]">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[48px] tracking-[-0.96px] max-w-[375px]">
            {thirdSection?.primaryHeadline || "Join Our Team"}
          </h2>
          <p className="font-poppins leading-[20px] text-[#767e92] text-[16px] text-center">
            {thirdSection?.subHeadline || "Become part of a mission-driven team transforming how students across India discover colleges, courses, exams, and careers. Find a role where your ideas, creativity, and passion can make real impact."}
          </p>
        </div>

        <div className="bg-white rounded-[20px] shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)] w-full p-[34px]">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-[166px] items-start lg:items-center justify-between mb-6">
            <div className="flex flex-col gap-[26px]">
              <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px]">
                Open Roles
              </h3>
              <div className="flex gap-[10px] items-center flex-wrap">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`border-[0.5px] px-[20px] py-[16px] rounded-[50px] font-poppins text-[16px] leading-[20px] transition-all whitespace-nowrap ${selectedCategory === category
                      ? "bg-[#513392] border-[#dac9ff] text-white shadow-sm"
                      : "bg-white border-[#e2e4e8] text-[#767e92] hover:bg-gray-50"
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#f6f7ff] border-[0.5px] border-[rgba(147,97,255,0.2)] rounded-[90px] h-[47px] flex items-center pl-[18px] pr-[4px] py-[4px] gap-[6px] w-full lg:w-auto lg:flex-1 lg:max-w-[400px]">
              <div className="flex items-center gap-[6px] flex-1 min-w-0">
                <SearchIcon
                  width={24}
                  height={24}
                  fill="#767e92"
                  className="flex-shrink-0"
                />
                <input
                  type="text"
                  placeholder="Search Roles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none font-poppins text-[16px] leading-[20px] text-[#767e92] placeholder:text-[#767e92] flex-1 min-w-0"
                />
              </div>
              <button className="bg-[#513392] rounded-[50px] px-[22px] py-[14px] text-white font-poppins text-[16px] leading-[20px] hover:bg-[var(--primary-hover)] transition-colors whitespace-nowrap flex-shrink-0">
                Search Now
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-0">
            {isLoading ? (
              <div className="p-8 text-center text-[#767e92]">Loading jobs...</div>
            ) : jobs.length > 0 ? (
              jobs.map((job, index) => (
                <div
                  key={job._id}
                  className={`bg-white h-[80px] flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 gap-4 ${index !== jobs.length - 1 ? "border-b border-gray-100" : ""
                    }`}
                >
                  <div className="flex flex-col px-4 py-[10px] flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                      <div className="flex flex-col">
                        <p className="font-helvetica font-normal leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                          {job.jobTitle}
                        </p>
                        <p className="font-helvetica font-light leading-[28px] text-[#767e92] text-[20px] tracking-[-0.4px]">
                          {job.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="border border-[#513392] bg-white text-[#513392] px-[20px] py-[10px] rounded-[30px]  shrink-0"
                    onClick={() =>
                      router.push(`/jobs-internships/${job._id}?fromCareer=true`)
                    }
                  >
                    <div className="flex items-center gap-[4px]">
                      <span className="font-poppins text-[16px] leading-[20px]">
                        Apply Now
                      </span>
                      <ArrowRightIcon
                        width={24}
                        height={24}
                        fill="currentColor"
                      />
                    </div>
                  </Button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-[#767e92]">No jobs found.</div>
            )
            }
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
