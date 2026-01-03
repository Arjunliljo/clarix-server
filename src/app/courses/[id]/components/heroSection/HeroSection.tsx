"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import {
  ArrowRightIcon,
  LoveIcon,
  ClockIcon,
  GraduationCapIcon,
  StarIcon,
} from "@/components/common/Icons";
import Image from "next/image";
import ApplyNowModal from "@/components/common/ApplyNowModal";

// Simple SVG icons for Share and Download
const ShareIcon = ({ width = 16, height = 16, fill = "#767E92" }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 10C11.44 10 10.93 10.25 10.55 10.64L6.5 8.5C6.56 8.33 6.6 8.17 6.6 8C6.6 7.83 6.56 7.67 6.5 7.5L10.55 5.36C10.93 5.75 11.44 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2C10.9 2 10 2.9 10 4C10 4.17 10.04 4.33 10.1 4.5L6.05 6.64C5.67 6.25 5.16 6 4.6 6C3.5 6 2.6 6.9 2.6 8C2.6 9.1 3.5 10 4.6 10C5.16 10 5.67 9.75 6.05 9.36L10.1 11.5C10.04 11.67 10 11.83 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z"
      fill={fill}
    />
  </svg>
);

const DownloadIcon = ({ width = 20, height = 20, fill = "#513392" }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2.5C10.3315 2.5 10.6495 2.6317 10.8839 2.86612C11.1183 3.10054 11.25 3.41848 11.25 3.75V10.4913L13.1163 8.625C13.3505 8.39058 13.6685 8.25888 14 8.25888C14.3315 8.25888 14.6495 8.39058 14.8837 8.625C15.1181 8.85942 15.2498 9.17736 15.2498 9.50888C15.2498 9.84039 15.1181 10.1583 14.8837 10.3927L10.8837 14.3927C10.6493 14.6271 10.3314 14.7588 10 14.7588C9.66848 14.7588 9.35054 14.6271 9.11612 14.3927L5.11612 10.3927C4.8817 10.1583 4.75 9.84039 4.75 9.50888C4.75 9.17736 4.8817 8.85942 5.11612 8.625C5.35054 8.39058 5.66848 8.25888 6 8.25888C6.33152 8.25888 6.64946 8.39058 6.88388 8.625L8.75 10.4913V3.75C8.75 3.41848 8.8817 3.10054 9.11612 2.86612C9.35054 2.6317 9.66848 2.5 10 2.5Z"
      fill={fill}
    />
    <path
      d="M3.75 16.25H16.25C16.5815 16.25 16.8995 16.3817 17.1339 16.6161C17.3683 16.8505 17.5 17.1685 17.5 17.5C17.5 17.8315 17.3683 18.1495 17.1339 18.3839C16.8995 18.6183 16.5815 18.75 16.25 18.75H3.75C3.41848 18.75 3.10054 18.6183 2.86612 18.3839C2.6317 18.1495 2.5 17.8315 2.5 17.5C2.5 17.1685 2.6317 16.8505 2.86612 16.6161C3.10054 16.3817 3.41848 16.25 3.75 16.25Z"
      fill={fill}
    />
  </svg>
);

const SettingsIcon = ({ width = 18, height = 18, fill = "#162447" }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z"
      fill={fill}
    />
    <path
      d="M15.75 9.75H15.6L15.375 9.525C15.525 9.225 15.6 8.925 15.6 8.625C15.6 8.325 15.525 8.025 15.375 7.725L15.6 7.5H15.75C16.1625 7.5 16.5 7.1625 16.5 6.75C16.5 6.3375 16.1625 6 15.75 6H15.6L15.375 6.225C15.225 5.925 15.15 5.625 15.15 5.325C15.15 5.025 15.225 4.725 15.375 4.425L15.6 4.2H15.75C16.1625 4.2 16.5 3.8625 16.5 3.45C16.5 3.0375 16.1625 2.7 15.75 2.7H14.625C14.325 2.1 13.875 1.575 13.35 1.2L13.2 0.75C13.2 0.3375 12.8625 0 12.45 0H11.55C11.1375 0 10.8 0.3375 10.8 0.75L10.65 1.2C10.125 1.575 9.675 2.1 9.375 2.7H8.25C7.8375 2.7 7.5 3.0375 7.5 3.45C7.5 3.8625 7.8375 4.2 8.25 4.2H8.4L8.625 4.425C8.775 4.725 8.85 5.025 8.85 5.325C8.85 5.625 8.775 5.925 8.625 6.225L8.4 6H8.25C7.8375 6 7.5 6.3375 7.5 6.75C7.5 7.1625 7.8375 7.5 8.25 7.5H8.4L8.625 7.725C8.775 8.025 8.85 8.325 8.85 8.625C8.85 8.925 8.775 9.225 8.625 9.525L8.4 9.75H8.25C7.8375 9.75 7.5 10.0875 7.5 10.5C7.5 10.9125 7.8375 11.25 8.25 11.25H9.375C9.675 11.85 10.125 12.375 10.65 12.75L10.8 13.2C10.8 13.6125 11.1375 13.95 11.55 13.95H12.45C12.8625 13.95 13.2 13.6125 13.2 13.2L13.35 12.75C13.875 12.375 14.325 11.85 14.625 11.25H15.75C16.1625 11.25 16.5 10.9125 16.5 10.5C16.5 10.0875 16.1625 9.75 15.75 9.75Z"
      fill={fill}
    />
  </svg>
);

type Course = {
  id?: number;
  title?: string;
  stream?: string;
  type?: string;
  [key: string]: any;
};

interface HeroSectionProps {
  course?: Course;
}

export default function HeroSection({ course }: HeroSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const courseDescription =
    "A 4-year industry-aligned program designed to build strong technical foundations, practical skills, and job-ready expertise.";

  return (
    <div
      style={{
        backgroundImage: "url('/images/coursebanner.png')",
      }}
      className="w-full h-[35rem] bg-cover bg-center relative flex items-center justify-center overflow-visible"
    >
      <div className="bg-white border-[8px] border-white/26 absolute bottom-[-120px] rounded-[20px] shadow-[1px_6px_40.6px_0px_rgba(0,0,0,0.04)] w-[90%] max-w-5xl p-5 min-h-[240px] z-10">
        {/* Top Right Actions */}
        <div className="absolute right-4 top-4 flex gap-[8px] items-center z-10">
          <button className="bg-white border-[0.5px] border-[rgba(118,126,146,0.21)] px-[8px] py-[8px] rounded-[50px] w-[80px] flex items-center justify-center gap-[3px] hover:bg-gray-50 transition-colors">
            <LoveIcon width={14} height={14} fill="#767e92" />
            <span className="text-[#767e92] text-[14px] leading-[18px] whitespace-nowrap">
              Wishlist
            </span>
          </button>
          <button className="bg-white border-[0.5px] border-[#e2e4e8] px-[8px] py-[8px] rounded-[50px] w-[80px] flex items-center justify-center gap-[3px] hover:bg-gray-50 transition-colors">
            <ShareIcon width={14} height={14} fill="#767e92" />
            <span className="text-[#767e92] text-[14px] leading-[18px] whitespace-nowrap">
              Share
            </span>
          </button>
        </div>

        {/* Rating Section */}
        <div className="absolute right-4 top-[60px] flex gap-[5px] items-center z-10">
          <div className="bg-[#fff4ae] p-[3px] rounded-[24px] flex items-center gap-[2px]">
            <StarIcon width={10} height={10} />
            <span className="text-[#162447] text-[14px] leading-[18px] whitespace-nowrap">
              4.9
            </span>
          </div>
          <span className="text-[#162447] text-[14px] leading-[18px] whitespace-nowrap opacity-60">
            (12345 reviews)
          </span>
        </div>

        {/* Main Content Container */}
        <div className="flex items-start gap-3 relative pr-[160px]">
          {/* Course Image */}
          <div className="bg-white border border-[#f2f2f2] flex flex-col items-start p-[8px] rounded-[14px] shrink-0 w-[110px]">
            <div className="bg-[#faf9f6] border-[#f2f2f2] border-[0.929px] flex flex-col items-start overflow-hidden rounded-[8px] w-full aspect-square">
              <Image
                src="/Dummy_College_Logo.png"
                alt="Course Image"
                width={94}
                height={94}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col gap-[18px]">
            {/* Title and Description */}
            <div className="flex flex-col gap-[12px]">
              <h1 className="text-[#162447] text-[20px] leading-[24px] font-medium tracking-[-0.4px]">
                {course?.title || "B.Tech in Computer Science & Engineering"}
              </h1>
              <p className="text-[#767e92] text-[14px] leading-[18px] max-w-[450px]">
                {courseDescription}
              </p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-[8px] items-center">
              <div className="bg-[#f6f7ff] px-[8px] py-[5px] rounded-[50px] flex items-center gap-[2px]">
                <ClockIcon width={16} height={16} fill="#162447" />
                <span className="text-[#162447] text-[12px] leading-[16px] whitespace-nowrap">
                  4 Years
                </span>
              </div>
              <div className="bg-[#f6f7ff] px-[8px] py-[5px] rounded-[50px] flex items-center gap-[2px]">
                <GraduationCapIcon width={16} height={16} fill="#162447" />
                <span className="text-[#162447] text-[12px] leading-[16px] whitespace-nowrap">
                  UG
                </span>
              </div>
              <div className="bg-[#f6f7ff] px-[8px] py-[5px] rounded-[50px] flex items-center gap-[2px]">
                <SettingsIcon width={16} height={16} fill="#162447" />
                <span className="text-[#162447] text-[12px] leading-[16px] whitespace-nowrap">
                  Full-Time
                </span>
              </div>
              <div className="bg-[#f6f7ff] px-[8px] py-[5px] rounded-[50px] flex items-center gap-[2px]">
                <SettingsIcon width={16} height={16} fill="#162447" />
                <span className="text-[#162447] text-[12px] leading-[16px] whitespace-nowrap">
                  AICTE Approved
                </span>
              </div>
              <div className="bg-gradient-to-r from-[#07B24E] to-[#07B24E] px-[12px] py-[8px] rounded-[50px]">
                <span className="text-white text-[12px] leading-[16px] whitespace-nowrap">
                  2025 Admissions
                </span>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex flex-wrap gap-[12px] items-center mt-1">
              <Button
                variant="primary"
                size="md"
                className="px-4 py-[8px] rounded-[24px] flex items-center gap-4 text-sm"
                onClick={() => setIsModalOpen(true)}
              >
                <span>Apply Now</span>
                <ArrowRightIcon width={20} height={20} />
              </Button>
              <Button
                variant="outline"
                size="md"
                className="px-4 py-[10px] rounded-[32px] border-[#513392] border-[0.5px] flex items-center gap-[12px] text-sm"
              >
                <span>View Colleges</span>
                <ArrowRightIcon width={18} height={18} fill="#162447" />
              </Button>
              <button className="px-[8px] py-[8px] flex items-center gap-[8px] hover:opacity-80 transition-opacity cursor-pointer">
                <span className="text-[#513392] text-[14px] leading-[18px] whitespace-nowrap">
                  Download Brochure
                </span>
                <DownloadIcon width={18} height={18} fill="#513392" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Now Modal */}
      <ApplyNowModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        course={course}
      />
    </div>
  );
}
