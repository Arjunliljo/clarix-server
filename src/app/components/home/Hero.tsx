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

const trendingTags = ["MIT Mumbai", "BITS Pilani", "NIT Trichy"];

export default function Hero() {
  const [activeTab, setActiveTab] = useState("colleges");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative flex flex-col overflow-hidden h-[100vh] sm:h-[70vh] md:h-[75vh] lg:h-[80vh] xl:h-[85vh] 2xl:h-[75vh]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://marketlube-website-assets.s3.ap-south-1.amazonaws.com/clarix/hero/clarixhero.png')",
            backgroundPosition: "center 35%",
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
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto py-12 px-4 sm:px-4 md:px-0 flex-1 flex items-end justify-between">
        <div className="flex flex-col gap-[14px] items-start ">
          <div className="rounded-[30px] border border-white/50 bg-white/10 backdrop-blur-[42px] px-[12px] py-[2px] inline-flex items-center justify-center">
            <p className="font-poppins text-[12px] leading-[20px] text-white whitespace-nowrap">
              Verified by 100K+ Students
            </p>
          </div>
          <h2 className="text-white font-helvetica text-[40px] font-medium leading-[48px] tracking-[-0.96px]">
            Your Dreams
            <br />
            Deserve the Right <br className="block sm:hidden" /> Direction
          </h2>

          <div className="mt-6 bg-white border-[6px] border-[rgba(255,255,255,0.24)] rounded-[12px] p-4 w-full max-w-full sm:max-w-[800px]">
            {/* Tabs */}
            <div className="flex gap-[2px] items-center justify-center mb-4">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const iconColor = isActive ? "#ffffff" : "#767E92";

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex gap-[4px] items-center justify-center px-6 py-2 h-[32px] rounded-[30px] transition-all ${
                      isActive
                        ? "bg-[#513392] text-white"
                        : "border-[0.5px] border-[#e2e4e8] text-[#767e92]"
                    }`}
                  >
                    <span className="text-[14px]">
                      {typeof tab.icon === "string"
                        ? tab.icon
                        : React.createElement(tab.icon, {
                            width: 16,
                            height: 16,
                            fill: iconColor,
                          })}
                    </span>
                    <p className="font-poppins text-[12px] leading-[16px] whitespace-nowrap">
                      {tab.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="flex gap-2 items-end mb-4">
              <div className="relative flex-1 bg-[#f6f7ff] h-[44px] rounded-[12px] shadow-[0px_0px_1px_0px_rgba(0,0,0,0.1)] flex items-center px-3">
                <SearchIcon
                  width={18}
                  height={18}
                  fill="#767e92"
                  className="mr-2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="eg: Engineering Colleges in Delhi"
                  className="flex-1 bg-transparent text-[12px] text-[#767e92] placeholder:text-[#767e92] focus:outline-none font-poppins"
                />
                <div className="bg-white p-1.5 rounded-[10px] ml-1.5">
                  <MicIcon width={16} height={16} fill="#767e92" />
                </div>
              </div>
              <button
                className="border-2 border-[#dbcdfb] flex items-center justify-center px-6 py-2.5 rounded-[12px] shadow-[2px_3px_12px_0px_rgba(164,128,241,0.42)] font-poppins text-[12px] leading-[16px] text-white whitespace-nowrap"
                style={{
                  backgroundImage:
                    "linear-gradient(159.767deg, rgb(126, 86, 211) 21.483%, rgb(81, 51, 146) 83.787%)",
                }}
              >
                Search
              </button>
            </div>

            {/* Trending Tags */}
            <div className="flex gap-1.5 items-center mb-4">
              <div className="flex gap-1.5 items-center">
                <TrendUpIcon width={16} height={16} fill="#767e92" />
                <p className="font-poppins text-[12px] leading-[16px] text-[#767e92] whitespace-nowrap">
                  Trending Now:
                </p>
              </div>
              <div className="flex gap-1 items-center">
                {trendingTags.map((tag, index) => (
                  <button
                    key={index}
                    className="bg-[#f6f7ff] flex items-center justify-center px-2.5 py-1.5 rounded-[30px] font-poppins text-[12px] leading-[16px] text-[#767e92] text-left whitespace-nowrap hover:bg-[#e8e9f5] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Decorative Divider */}
            <div className="mt-2 mb-2 h-px bg-linear-to-r from-transparent via-[#e2e4e8] to-transparent"></div>

            {/* Verification Badges */}
            <div className="flex gap-4 items-center">
              <div className="flex gap-1.5 items-center">
                <VerifyIcon width={16} height={16} fill="#00A1D7" />
                <p className="font-poppins text-[12px] leading-[16px] text-[#767e92] whitespace-nowrap">
                  UGC & AICTE Verified Data
                </p>
              </div>
              <div className="flex gap-1.5 items-center">
                <StarIcon width={16} height={16} fill="#767e92" />
                <p className="font-poppins text-[12px] leading-[16px] text-[#767e92] whitespace-nowrap">
                  4.8 Avg Student Rating
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[14px] items-start max-w-[500px]">
          <div className="flex flex-col gap-[14px] items-start relative shadow-[0px_4px_8.9px_0px_rgba(0,0,0,0.35)]">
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
            <button className="relative backdrop-blur-[7.58px] bg-[#513392] border border-[#6a41c1] rounded-[20px] px-4 py-1.5 flex items-center gap-4 shadow-[1px_-6px_22px_-12px_rgba(255,255,255,0.15),-1.858px_-1.732px_5px_-8px_rgba(255,255,255,0.15)] hover:opacity-90 transition-opacity">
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
      </div>
    </section>
  );
}
