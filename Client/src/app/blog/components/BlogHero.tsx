"use client";

import React from "react";
import { ChevronRightIcon, SearchIcon } from "@/components/common/Icons";
import { Button } from "@/components/common/Button";
import ContentWrapper from "@/components/Ui/ContentWrapper";

const categories = [
  "College Rankings",
  "Student Life",
  "Exam Updates",
  "Study Abroad",
  "Scholarship Guides",
  "Tips & Tricks",
  "Career Advice",
];

export default function BlogHero() {
  return (
    <section className="relative min-h-[560px] w-full overflow-hidden bg-gradient-to-br from-[#513392] via-[#6041ad] to-[#6846b6]">
      <ContentWrapper className="relative h-full py-16">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-[2px]">
          <p className="font-poppins text-[16px] leading-[20px] text-[rgba(255,255,255,0.87)]">
            Home
          </p>
          <ChevronRightIcon
            width={12}
            height={12}
            fill="rgba(255,255,255,0.87)"
          />
          <p className="font-helvetica font-light text-[16px] leading-[20px] text-[rgba(255,255,255,0.87)] tracking-[-0.32px]">
            Blog
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-[301px] items-start">
          {/* Left: Title and Description */}
          <div className="flex flex-col gap-[30px] max-w-[595px]">
            <h1 className="font-helvetica font-medium leading-[32px] md:leading-[48px] text-white text-[24px] md:text-[40px] lg:text-[48px] tracking-[-0.96px]">
              Explore Guides, Insights & Stories to Shape Your Education Journey
            </h1>
            <p className="font-poppins text-[14px] md:text-[16px] leading-[20px] text-[rgba(255,255,255,0.7)] max-w-[548px]">
              Stay updated with the latest exam news, college rankings,
              scholarships, career tips, and student experiences — all curated
              to help you make smarter decision
            </p>
          </div>

          {/* Right: Search and Categories */}
          <div className="flex flex-col gap-[38px]">
            {/* Search Bar */}
            <div className="bg-[#f6f7ff] border-[0.5px] border-[rgba(147,97,255,0.2)] rounded-[90px] h-[40px] md:h-[54px] flex items-center pl-[12px] md:pl-[18px] pr-[4px] py-[4px] gap-[6px]">
              <div className="flex items-center gap-[6px] flex-1">
                <div className="w-5 h-5 md:w-6 md:h-6">
                  <SearchIcon />
                </div>
                <p className="font-poppins text-[12px] md:text-[16px] leading-[20px] text-[#767e92]">
                  Search for Blogs
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                className="bg-[#513392] rounded-[50px] px-[16px] md:px-[22px] py-[8px] md:py-[14px] text-white text-[12px] md:text-[14px]"
              >
                Search Now
              </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex gap-3 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  className="bg-[rgba(255,255,255,0.1)] border-[1.333px] border-[rgba(255,255,255,0.1)] rounded-[120px] px-2 py-1 md:px-3 md:py-2 text-white font-poppins text-[12px] md:text-[14px] leading-[16px] md:leading-[18px] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
