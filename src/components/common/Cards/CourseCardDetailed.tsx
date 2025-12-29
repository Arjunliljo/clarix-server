"use client";

import React from "react";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon, BookmarkIcon } from "@/components/common/Icons";

export interface CourseCardDetailedProps {
  title?: string;
  stream?: string;
  type?: string;
  entranceExams?: string[];
  topSpecialisations?: string[];
  topColleges?: string[];
  collegeCount?: number;
  onViewDetails?: () => void;
  onViewColleges?: () => void;
  onBookmark?: () => void;
  isBookmarked?: boolean;
}

// Icon components for specialisations and colleges
const SpecialisationIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2L12.09 7.26L18 8.27L14 12.14L14.91 18.02L10 15.77L5.09 18.02L6 12.14L2 8.27L7.91 7.26L10 2Z"
      fill="#513392"
    />
  </svg>
);

const CollegeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2L2 7L10 12L18 7L10 2Z"
      fill="#513392"
    />
    <path
      d="M2 9L10 14L18 9"
      stroke="#513392"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 12L10 17L18 12"
      stroke="#513392"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Separator component
const Separator = () => (
  <div className="flex h-[15px] items-center justify-center w-0">
    <div className="flex-none rotate-90">
      <div className="h-0 relative w-[15px]">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg
            width="15"
            height="1"
            viewBox="0 0 15 1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="0"
              y1="0.5"
              x2="15"
              y2="0.5"
              stroke="#767e92"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

export default function CourseCardDetailed({
  title = "B.Tech in Computer Science & Engineering",
  stream = "Engineering",
  type = "Degree (Full-Time)",
  entranceExams = ["JEE Main", "JEE Advanced", "State CET", "CUET"],
  topSpecialisations = ["CSE", "ECE", "Mechanical", "IT", "Civil"],
  topColleges = ["IITs", "NITs", "VIT", "SRM", "MIT"],
  collegeCount = 3521,
  onViewDetails,
  onViewColleges,
  onBookmark,
  isBookmarked = false,
}: CourseCardDetailedProps) {
  return (
    <div className="bg-white border border-[#f2f2f2] h-[314px] overflow-hidden relative rounded-[20px] shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.05)] w-full">
      {/* Bookmark Button */}
      <button
        onClick={onBookmark}
        className="absolute bg-white border border-[#767e92] flex items-center justify-center p-[4.47px] right-[21.15px] rounded-[27.94px] top-[21.5px] z-10 hover:bg-[#f6f7ff] transition-colors"
        aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
      >
        <BookmarkIcon
          width={13.411}
          height={13.411}
          fill={isBookmarked ? "#513392" : "none"}
          className={isBookmarked ? "" : "stroke-[#767e92]"}
          filled={isBookmarked}
        />
      </button>

      {/* Title and Meta Info */}
      <div className="absolute flex flex-col gap-[10px] items-start left-[21.5px] top-[21.5px]">
        <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px] whitespace-nowrap">
          {title}
        </h3>
        <div className="flex font-poppins gap-4 items-start leading-[20px] text-[#767e92] text-[14px] whitespace-nowrap">
          <span>Stream: {stream}</span>
          <span>Type: {type}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="absolute h-0 left-[21.5px] top-[71.5px] w-[calc(100%-43px)]">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg width="100%" height="1" viewBox="0 0 651 1" fill="none">
            <line
              x1="0"
              y1="0.5"
              x2="651"
              y2="0.5"
              stroke="#e2e4e8"
              strokeWidth="0.5"
            />
          </svg>
        </div>
      </div>

      {/* Entrance Exams Section */}
      <div className="absolute flex flex-col gap-[14px] items-start left-[21.5px] top-[87.5px] w-[461px]">
        <p className="font-poppins leading-[20px] text-[#162447] text-[16px]">
          Entrance Exams:
        </p>
        <div className="flex gap-2 items-center flex-wrap">
          {entranceExams.map((exam, index) => (
            <div
              key={index}
              className="bg-[#f6f7ff] flex items-center justify-center px-4 py-2 rounded-[30px]"
            >
              <p className="font-poppins leading-[20px] text-[#513392] text-[14px] whitespace-nowrap">
                {exam}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Specialisations and Colleges Section */}
      <div className="absolute flex flex-col gap-[14px] items-start left-[21.5px] top-[160.5px] w-[498px]">
        {/* Top Specialisations */}
        <div className="flex gap-[5px] items-center w-full">
          <div className="flex-shrink-0">
            <SpecialisationIcon />
          </div>
          <div className="flex gap-[14px] items-center">
            <p className="font-poppins leading-[20px] text-[#767e92] text-[16px] whitespace-nowrap">
              Top Specialisations:
            </p>
            <div className="flex gap-3 items-center flex-wrap">
              {topSpecialisations.map((spec, index) => (
                <React.Fragment key={index}>
                  <p className="font-poppins leading-[20px] text-[#162447] text-[16px] whitespace-nowrap">
                    {spec}
                  </p>
                  {index < topSpecialisations.length - 1 && <Separator />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Top Colleges */}
        <div className="flex gap-[5px] items-center">
          <div className="flex-shrink-0">
            <CollegeIcon />
          </div>
          <div className="flex gap-[10px] items-start">
            <p className="font-poppins leading-[20px] text-[#767e92] text-[16px] whitespace-nowrap">
              Top Colleges:
            </p>
            <div className="flex gap-3 items-center flex-wrap">
              {topColleges.map((college, index) => (
                <React.Fragment key={index}>
                  <p className="font-poppins leading-[20px] text-[#162447] text-[16px] whitespace-nowrap">
                    {college}
                  </p>
                  {index < topColleges.length - 1 && <Separator />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute flex gap-[22px] items-center left-[21.5px] top-[234.5px]">
        <Button
          variant="primary"
          size="md"
          onClick={onViewDetails}
          className="rounded-[30px] px-4 py-[5px] flex items-center gap-6 text-[14px] leading-5"
        >
          View Details
          <ArrowRightIcon width={24} height={24} fill="#f6f7ff" />
        </Button>
        <Button
          variant="outline"
          size="md"
          onClick={onViewColleges}
          className="rounded-[30px] px-4 py-[5px] flex items-center gap-6 text-[14px] leading-5 border-[#513392]"
        >
          View Colleges
          <ArrowRightIcon width={24} height={24} fill="#513392" />
        </Button>
        <div className="bg-[#f6f7ff] flex items-start px-[14px] py-3 rounded-[50px]">
          <div className="flex gap-2 items-center">
            <p className="font-poppins leading-5 text-[#162447] text-[16px]">
              Colleges :
            </p>
            <p className="font-helvetica font-medium leading-[28px] text-[#513392] text-[24px] tracking-[-0.48px]">
              {collegeCount.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
