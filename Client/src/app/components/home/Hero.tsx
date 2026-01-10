"use client";

import React, { useState } from "react";
import {
  GraduationCapIcon,
  OpenBookIcon,
  DocIcon,
  TrophyIcon,
  SuitCaseIcon,
  SearchIcon,
  MicIcon,
  TrendUpIcon,
  VerifyIcon,
  StarIcon,
  ChevronRightIcon,
  BranchIcon,
  type GraduationCapIconProps,
  type OpenBookIconProps,
  type DocIconProps,
  type TrophyIconProps,
  type SuitCaseIconProps,
} from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { useRouter } from "next/navigation";

type TabIcon =
  | React.ComponentType<
      | GraduationCapIconProps
      | OpenBookIconProps
      | DocIconProps
      | TrophyIconProps
      | SuitCaseIconProps
    >
  | string;

type Tab = {
  id: string;
  label: string;
  icon: TabIcon;
};

const tabs: Tab[] = [
  {
    id: "colleges",
    label: "Colleges",
    icon: GraduationCapIcon,
  },
  {
    id: "courses",
    label: "Courses",
    icon: OpenBookIcon,
  },
  { id: "exams", label: "Exams", icon: DocIcon },
  { id: "scholarships", label: "Scholarships", icon: TrophyIcon },
  { id: "jobs", label: "Jobs", icon: SuitCaseIcon },
];

// Placeholders for each tab
const tabPlaceholders: Record<string, string> = {
  colleges: "eg: Engineering Colleges in Delhi",
  courses: "eg: BCA programs with placements",
  exams: "eg: JEE Main 2025 dates",
  scholarships: "eg: Merit Scholarships for BTech",
  jobs: "eg: Campus Placements in IT",
};

// Trending tags for each tab
const tabTrendingTags: Record<string, string[]> = {
  colleges: ["MIT Mumbai", "BITS Pilani", "NIT Trichy"],
  courses: ["B.Tech CS", "MBA", "BCA"],
  exams: ["JEE Main", "NEET", "CAT"],
  scholarships: ["Merit Based", "Need Based", "Sports"],
  jobs: ["Merit Based", "Need Based", "Sports"],
};

export default function Hero() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("colleges");
  const [searchQuery, setSearchQuery] = useState("");

  // Get current placeholder and trending tags based on active tab
  const currentPlaceholder =
    tabPlaceholders[activeTab] || tabPlaceholders.colleges;
  const currentTrendingTags =
    tabTrendingTags[activeTab] || tabTrendingTags.colleges;

  // Handle search
  const handleSearch = () => {
    if (searchQuery.trim()) {
      // TODO: Implement actual search functionality
      console.log(`Searching for "${searchQuery}" in ${activeTab}`);
      // You can add navigation or API call here
    }
  };

  // Handle trending tag click
  const handleTrendingTagClick = (tag: string) => {
    setSearchQuery(tag);
    // Optionally trigger search immediately
    // handleSearch();
  };

  // Handle Enter key press in search input
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Handle mic icon click (for voice search)
  const handleMicClick = () => {
    // TODO: Implement voice search functionality
    console.log("Voice search clicked");
    // You can add voice recognition API here
  };

  const handleStartExploring = () => {
    console.log("Start Exploring clicked");
    router.push("/colleges");
  };

  return (
    <section className="relative flex flex-col overflow-hidden  sm:rounded-none h-[125vh] sm:h-[110vh] md:h-[110vh] lg:h-[750px] xl:h-[750px] 2xl:h-[750px]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Mobile background with combined gradient and image */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-[35%_35%] sm:hidden"
          style={{
            backgroundImage: [
              "linear-gradient(180deg, rgba(36, 10, 92, 0.50) 60.58%, rgba(81, 51, 146, 0.00) 100%)",
              "url('https://marketlube-website-assets.s3.ap-south-1.amazonaws.com/clarix/hero/clarixhero.png')",
            ].join(", "),
          }}
        ></div>
        {/* Desktop background */}
        <div
          className="hidden sm:block absolute inset-0 bg-cover bg-no-repeat bg-[center_35%]"
          style={{
            backgroundImage:
              "url('https://marketlube-website-assets.s3.ap-south-1.amazonaws.com/clarix/hero/clarixhero.png')",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(36, 10, 92, 0.1) 0.48%, rgba(81, 51, 146, 0.00) 100%)",
            }}
          ></div>
        </div>
      </div>
      {/* Content */}
      <ContentWrapper className="relative z-10 w-full  py-12 px-4 sm:px-4 md:px-0 flex-1 flex flex-col xl:flex-row items-end justify-end xl:justify-between gap-6">
        <div className="flex flex-col gap-[14px] items-start w-full xl:w-auto order-1">
          <div className="rounded-[30px] border border-white/50 bg-white/20 backdrop-blur-[42px] px-[12px] py-[2px] inline-flex items-center justify-center">
            <p className="font-poppins text-[12px] leading-[20px] text-white whitespace-nowrap">
              Verified by 100K+ Students
            </p>
          </div>
          <h2 className="text-white font-helvetica text-[40px] xl:text-[48px] font-medium leading-[48px] tracking-[-0.96px]">
            Your Dreams
            <br />
            Deserve the Right <br className="block sm:hidden" /> Direction
          </h2>

          {/* Right section - appears here on screens < 1200px */}
          <div className="flex flex-col gap-[14px] items-start max-w-[500px] w-full xl:hidden order-2">
            <div className="flex flex-col gap-[14px] items-start relative ">
              <h3
                className="font-helvetica text-[18px] font-medium leading-[28px] text-white tracking-[-0.48px]"
                style={{ textShadow: "0px 4px 11.8px rgba(0,0,0,0.25)" }}
              >
                Where Verified Data Meets Real Student Voices
              </h3>
              <p
                className="font-poppins text-white text-[12px] font-normal leading-[16px]"
                style={{ textShadow: "0 4px 11.8px rgba(0,0,0,0.25)" }}
              >
                Make confident education decisions with verified data, authentic
                peer reviews, scholarships, and job outcomes all in one platform
                built for Indian students.
              </p>
            </div>
            <div className="flex gap-4 items-center">
              {/* Start Exploring Button */}
              <button
                onClick={handleStartExploring}
                className="relative backdrop-blur-[7.58px] bg-[#513392] border border-[#6a41c1] rounded-[20px] px-4 py-1.5 flex items-center gap-4 shadow-[1px_-6px_22px_-12px_rgba(255,255,255,0.15),-1.858px_-1.732px_5px_-8px_rgba(255,255,255,0.15)] hover:opacity-90 transition-opacity"
              >
                <p className="font-poppins text-[14px] leading-[18px] text-white whitespace-nowrap">
                  Start Exploring
                </p>
                <div className="bg-white border border-white rounded-full p-0.5">
                  <ChevronRightIcon width={18} height={18} fill="#513392" />
                </div>
                {/* Inner shadow overlay */}
                <div className="absolute -inset-px pointer-events-none rounded-[20px] shadow-[inset_2.146px_2px_9.24px_0px_rgba(255,255,255,0.13),inset_1.217px_1.134px_4.62px_0px_rgba(255,255,255,0.13)]" />
              </button>

              {/* Compare Colleges Button */}
              <button className="bg-white rounded-[32px] px-3 py-2 flex items-center gap-1.5 hover:opacity-90 transition-opacity">
                <BranchIcon width={16} height={16} fill="#513392" />
                <p className="font-poppins text-[14px] leading-[18px] text-[#513392] whitespace-nowrap">
                  Compare Colleges
                </p>
              </button>
            </div>
          </div>

          <div className="mt-6 bg-white border-[6px] border-[rgba(255,255,255,0.24)] rounded-[12px] p-4 w-full max-w-full sm:max-w-[800px] xl:max-w-[1000px] 2xl:max-w-[1200px] order-3">
            {/* Tabs */}
            <div className="flex gap-[2px] items-center justify-center mb-4">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const iconColor = isActive ? "#ffffff" : "#767E92";

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-[2.4px]  sm:gap-[4px] items-center justify-center px-2 py-2 sm:px-6 sm:py-2 h-[28px] sm:h-[32px] rounded-[20px] sm:rounded-[30px] transition-all shrink-0 ${
                      isActive
                        ? "border-[0.5px] bg-[#513392] text-white"
                        : "border-[0.5px] border-[#e2e4e8] text-[#767e92] cursor-pointer"
                    }`}
                  >
                    <span className="text-[7px] sm:text-[14px]">
                      {typeof tab.icon === "string" ? (
                        tab.icon
                      ) : (
                        <>
                          <span className="sm:hidden">
                            {React.createElement(tab.icon, {
                              width: 7.226,
                              height: 7.226,
                              fill: iconColor,
                            })}
                          </span>
                          <span className="hidden sm:inline">
                            {React.createElement(tab.icon, {
                              width: 16,
                              height: 16,
                              fill: iconColor,
                            })}
                          </span>
                        </>
                      )}
                    </span>
                    <p className="font-poppins text-[10px] sm:text-[12px] leading-[8px] sm:leading-[16px] whitespace-nowrap">
                      {tab.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-[10px] sm:gap-2 items-stretch sm:items-end mb-4">
              <div className="relative flex-1 bg-[#f6f7ff] h-[31px] sm:h-[44px] rounded-[8.68px] sm:rounded-[12px] shadow-[0px_0px_0.401px_0px_rgba(0,0,0,0.1)] sm:shadow-[0px_0px_1px_0px_rgba(0,0,0,0.1)] flex items-center px-[7.6px] sm:px-3">
                <span className="sm:hidden">
                  <SearchIcon
                    width={9.635}
                    height={9.635}
                    fill="#767e92"
                    aria-hidden="true"
                  />
                </span>
                <span className="hidden sm:inline">
                  <SearchIcon
                    width={18}
                    height={18}
                    fill="#767e92"
                    className="mr-2"
                    aria-hidden="true"
                  />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={currentPlaceholder}
                  className="flex-1 bg-transparent text-[8.68px] sm:text-[12px] text-[#767e92] placeholder:text-[#767e92] focus:outline-none font-poppins ml-[4.818px] sm:ml-2 leading-[8.029px] sm:leading-normal"
                />
                <button
                  onClick={handleMicClick}
                  className="bg-white p-[7.595px] sm:p-1.5 rounded-[6.51px] sm:rounded-[10px] ml-1.5 hover:bg-[#f0f0f0] transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="Voice search"
                >
                  <span className="sm:hidden">
                    <MicIcon width={9.635} height={9.635} fill="#767e92" />
                  </span>
                  <span className="hidden sm:inline">
                    <MicIcon width={16} height={16} fill="#767e92" />
                  </span>
                </button>
              </div>
              <button
                onClick={handleSearch}
                className="border-[0.803px] sm:border-2 border-[#dbcdfb] flex items-center justify-center px-[21.278px] sm:px-6 py-[12.89px] sm:py-2.5 rounded-[8.68px] sm:rounded-[12px] shadow-[0.803px_1.204px_4.818px_0px_rgba(164,128,241,0.42)] sm:shadow-[2px_3px_12px_0px_rgba(164,128,241,0.42)] font-poppins text-[6.423px] sm:text-[12px] leading-[8.029px] sm:leading-[16px] text-white whitespace-nowrap w-full sm:w-auto hover:opacity-90 transition-opacity cursor-pointer"
                style={{
                  backgroundImage:
                    "linear-gradient(174.903deg, rgb(126, 86, 211) 21.483%, rgb(81, 51, 146) 83.787%)",
                }}
              >
                Search
              </button>
            </div>

            {/* Trending Tags */}
            <div className="flex flex-row gap-[2.4px] sm:gap-1.5 items-center mb-4 flex-wrap">
              <span className="sm:hidden">
                <TrendUpIcon width={8.029} height={8.029} fill="#767e92" />
              </span>
              <span className="hidden sm:inline">
                <TrendUpIcon width={16} height={16} fill="#767e92" />
              </span>
              <p className="font-poppins text-[8.68px] sm:text-[12px] leading-[8.029px] sm:leading-[16px] text-[#767e92] whitespace-nowrap mr-[2.4px] sm:mr-1.5">
                Trending Now:
              </p>
              <div className="flex gap-[0.803px] sm:gap-1 items-center flex-wrap">
                {currentTrendingTags.map((tag, index) => (
                  <button
                    key={index}
                    onClick={() => handleTrendingTagClick(tag)}
                    className="bg-[#f6f7ff] flex items-center justify-center px-[7.595px] sm:px-2.5 py-[4.34px] sm:py-1.5 rounded-[17.361px] sm:rounded-[30px] font-poppins text-[8.68px] sm:text-[12px] leading-[8.029px] sm:leading-[16px] text-[#767e92] text-left whitespace-nowrap hover:bg-[#e8e9f5] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Decorative Divider */}
            <div className="mt-2 mb-2 h-px bg-linear-to-r from-transparent via-[#e2e4e8] to-transparent"></div>

            {/* Verification Badges */}
            <div className="flex flex-row gap-[19.531px] sm:gap-4 items-center flex-wrap">
              <div className="flex gap-[2.17px] sm:gap-1.5 items-center">
                <span className="sm:hidden">
                  <VerifyIcon width={8.029} height={8.029} fill="#00A1D7" />
                </span>
                <span className="hidden sm:inline">
                  <VerifyIcon width={16} height={16} fill="#00A1D7" />
                </span>
                <p className="font-poppins text-[8.68px] sm:text-[12px] leading-[8.029px] sm:leading-[16px] text-[#767e92] whitespace-nowrap">
                  UGC & AICTE Verified Data
                </p>
              </div>
              <div className="flex gap-[2.17px] sm:gap-1.5 items-center">
                <span className="sm:hidden">
                  <StarIcon width={8.029} height={8.029} fill="#767e92" />
                </span>
                <span className="hidden sm:inline">
                  <StarIcon width={16} height={16} fill="#767e92" />
                </span>
                <p className="font-poppins text-[8.68px] sm:text-[12px] leading-[8.029px] sm:leading-[16px] text-[#767e92] whitespace-nowrap">
                  4.8 Avg Student Rating
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Right section - appears on the right side on screens >= 1200px */}
        <div className="hidden xl:flex flex-col gap-[14px] items-start max-w-[500px] order-2">
          <div className="flex flex-col gap-[14px] items-start relative ">
            <h3
              className="font-helvetica text-[24px] font-medium leading-[28px] text-white tracking-[-0.48px]"
              style={{ textShadow: "0px 4px 11.8px rgba(0,0,0,0.25)" }}
            >
              Where Verified Data Meets Real Student Voices
            </h3>
            <p
              className="font-poppins text-[16px] font-normal leading-[20px] text-[rgba(255,255,255,0.94)]"
              style={{ textShadow: "0px 4px 11.8px rgba(0,0,0,0.25)" }}
            >
              Make confident education decisions with verified data, authentic
              peer reviews, scholarships, and job outcomes all in one platform
              built for Indian students.
            </p>
          </div>
          <div className="flex gap-4 items-center">
            {/* Start Exploring Button */}
            <button
              onClick={handleStartExploring}
              className="relative backdrop-blur-[7.58px] bg-[#513392] border border-[#6a41c1] rounded-[20px] px-4 py-1.5 flex items-center gap-4 shadow-[1px_-6px_22px_-12px_rgba(255,255,255,0.15),-1.858px_-1.732px_5px_-8px_rgba(255,255,255,0.15)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <p className="font-poppins text-[14px] leading-[18px] text-white whitespace-nowrap">
                Start Exploring
              </p>
              <div className="bg-white border border-white rounded-full p-0.5">
                <ChevronRightIcon width={18} height={18} fill="#513392" />
              </div>
              {/* Inner shadow overlay */}
              <div className="absolute -inset-px pointer-events-none rounded-[20px] shadow-[inset_2.146px_2px_9.24px_0px_rgba(255,255,255,0.13),inset_1.217px_1.134px_4.62px_0px_rgba(255,255,255,0.13)]" />
            </button>

            {/* Compare Colleges Button */}
            <button
              className="bg-white rounded-[32px] px-3 py-2 flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
              onClick={() => router.push("/colleges/compare")}
            >
              <BranchIcon width={16} height={16} fill="#513392" />
              <p className="font-poppins text-[14px] leading-[18px] text-[#513392] whitespace-nowrap">
                Compare Colleges
              </p>
            </button>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
