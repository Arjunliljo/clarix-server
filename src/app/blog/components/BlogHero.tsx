"use client";

import React from "react";
import { ChevronRightIcon } from "@/components/common/Icons";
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
            <h1 className="font-helvetica font-medium leading-[48px] text-white text-[48px] tracking-[-0.96px]">
              Explore Guides, Insights & Stories to Shape Your Education Journey
            </h1>
            <p className="font-poppins text-[16px] leading-[20px] text-[rgba(255,255,255,0.7)] max-w-[548px]">
              Stay updated with the latest exam news, college rankings,
              scholarships, career tips, and student experiences — all curated
              to help you make smarter decision
            </p>
          </div>

          {/* Right: Search and Categories */}
          <div className="flex flex-col gap-[38px]">
            {/* Search Bar */}
            <div className="bg-[#f6f7ff] border-[0.5px] border-[rgba(147,97,255,0.2)] rounded-[90px] h-[47px] flex items-center pl-[18px] pr-[4px] py-[4px] gap-[6px]">
              <div className="flex items-center gap-[6px] flex-1">
                <div className="w-6 h-6">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z"
                      stroke="#767e92"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 21L16.65 16.65"
                      stroke="#767e92"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  Search for Blogs
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                className="bg-[#513392] rounded-[50px] px-[22px] py-[14px] text-white"
              >
                Search Now
              </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 flex-wrap">
                {categories.slice(0, 3).map((category) => (
                  <button
                    key={category}
                    className="bg-[rgba(255,255,255,0.1)] border-[1.333px] border-[rgba(255,255,255,0.1)] rounded-[120px] px-5 py-3 text-white font-poppins text-[16px] leading-[20px] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="flex gap-4 flex-wrap">
                {categories.slice(3, 6).map((category) => (
                  <button
                    key={category}
                    className="bg-[rgba(255,255,255,0.1)] border-[1.333px] border-[rgba(255,255,255,0.1)] rounded-[120px] px-5 py-3 text-white font-poppins text-[16px] leading-[20px] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
              <button className="bg-[rgba(255,255,255,0.1)] border-[1.333px] border-[rgba(255,255,255,0.1)] rounded-[120px] px-5 py-3 text-white font-poppins text-[16px] leading-[20px] hover:bg-[rgba(255,255,255,0.15)] transition-colors w-fit">
                {categories[6]}
              </button>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
