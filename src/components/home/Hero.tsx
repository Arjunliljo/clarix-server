"use client";

import React, { useState } from "react";
import Link from "next/link";

const tabs = [
  { id: "colleges", label: "Colleges", icon: "🎓" },
  { id: "courses", label: "Courses", icon: "📚" },
  { id: "exams", label: "Exams", icon: "📝" },
  { id: "scholarships", label: "Scholarships", icon: "💰" },
  { id: "jobs", label: "Jobs", icon: "💼" },
];

const trendingTags = ["MIT Mumbai", "BITS Pilani", "NIT Trichy"];

export default function Hero() {
  const [activeTab, setActiveTab] = useState("colleges");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative h-[75vh] flex flex-col overflow-hidden">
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
      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 py-12 flex-1 flex items-end justify-between">
        <div className="flex flex-col gap-[14px] items-start">
          <div className="rounded-[30px] border border-white/50 bg-white/10 backdrop-blur-[42px] px-[12px] py-[2px] inline-flex items-center justify-center">
            <p className="font-poppins text-[12px] leading-[20px] text-white whitespace-nowrap">
              Verified by 100K+ Students
            </p>
          </div>
          <h2 className="text-white font-helvetica text-[40px] font-medium leading-[48px] tracking-[-0.96px]">
            Your Dreams
            <br />
            Deserve the Right Direction
          </h2>
          <div className="mt-6 bg-white border-[6px] border-[rgba(255,255,255,0.24)] rounded-[12px] p-4 max-w-[800px]">
            {/* Tabs */}
            <div className="flex gap-[2px] items-center justify-center mb-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex gap-[4px] items-center justify-center px-6 py-2 h-[32px] rounded-[30px] transition-all ${
                    activeTab === tab.id
                      ? "bg-[#513392] text-white"
                      : "border-[0.5px] border-[#e2e4e8] text-[#767e92]"
                  }`}
                >
                  <span className="text-[14px]">{tab.icon}</span>
                  <p className="font-poppins text-[12px] leading-[16px] whitespace-nowrap">
                    {tab.label}
                  </p>
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="flex gap-2 items-end mb-4">
              <div className="relative flex-1 bg-[#f6f7ff] h-[44px] rounded-[12px] shadow-[0px_0px_1px_0px_rgba(0,0,0,0.1)] flex items-center px-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="mr-2"
                >
                  <path
                    d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
                    fill="#767e92"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="eg: Engineering Colleges in Delhi"
                  className="flex-1 bg-transparent text-[12px] text-[#767e92] placeholder:text-[#767e92] focus:outline-none font-poppins"
                />
                <div className="bg-white p-1.5 rounded-[10px] ml-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z"
                      fill="#767e92"
                    />
                  </svg>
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z"
                    fill="#767e92"
                  />
                </svg>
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

            {/* Verification Badges */}
            <div className="flex gap-4 items-center">
              <div className="flex gap-1.5 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"
                    fill="#767e92"
                  />
                </svg>
                <p className="font-poppins text-[12px] leading-[16px] text-[#767e92] whitespace-nowrap">
                  UGC & AICTE Verified Data
                </p>
              </div>
              <div className="flex gap-1.5 items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="#767e92"
                  />
                </svg>
                <p className="font-poppins text-[12px] leading-[16px] text-[#767e92] whitespace-nowrap">
                  4.8 Avg Student Rating
                </p>
              </div>
            </div>

            {/* Decorative Divider */}
            <div className="mt-4 h-px bg-linear-to-r from-transparent via-[#e2e4e8] to-transparent"></div>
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
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                    fill="#513392"
                  />
                </svg>
              </div>
              {/* Inner shadow overlay */}
              <div className="absolute -inset-px pointer-events-none rounded-[20px] shadow-[inset_2.146px_2px_9.24px_0px_rgba(255,255,255,0.13),inset_1.217px_1.134px_4.62px_0px_rgba(255,255,255,0.13)]" />
            </button>

            {/* Compare Colleges Button */}
            <button className="bg-white rounded-[32px] px-3 py-2 flex items-center gap-1.5 hover:opacity-90 transition-opacity">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
              >
                {/* Left square with left arrow */}
                <rect
                  x="2"
                  y="6"
                  width="6"
                  height="6"
                  stroke="#513392"
                  strokeWidth="1.5"
                  fill="none"
                  rx="1"
                />
                <path
                  d="M1 9L3 7L1 5"
                  stroke="#513392"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {/* Right square with right arrow */}
                <rect
                  x="12"
                  y="6"
                  width="6"
                  height="6"
                  stroke="#513392"
                  strokeWidth="1.5"
                  fill="none"
                  rx="1"
                />
                <path
                  d="M19 9L17 7L19 5"
                  stroke="#513392"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {/* Connecting line */}
                <line
                  x1="8"
                  y1="9"
                  x2="12"
                  y2="9"
                  stroke="#513392"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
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
