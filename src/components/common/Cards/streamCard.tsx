"use client";
import React, { forwardRef, ReactNode } from "react";

export interface StreamCardProps {
  /** Stream title, e.g. "Engineering & Technology" */
  title: string;
  /** Short description shown under the title */
  description: string;
  /** JSX icon rendered in the top-left box */
  icon: ReactNode;
  /** Label text for the "Top Courses" row (without the prefix) */
  topCourses: string;
  /** Label text for the "Popular Careers" row (without the prefix) */
  popularCareers: string;
  /** Optional className to tweak layout from parent (width, margin, etc.) */
  className?: string;
}

/**
 * StreamCard
 *
 * Reusable card for the "Career Streams" section, matching the Figma design:
 * - Rounded white card with subtle shadow
 * - Icon pill at the top-left
 * - Title + description
 * - Two rows: "Top Courses" and "Popular Careers" with arrow CTAs
 */
const StreamCard = forwardRef<HTMLDivElement, StreamCardProps>(
  (
    { title, description, icon, topCourses, popularCareers, className = "" },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`shrink-0 bg-white rounded-[26px] p-[24px] shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.05)] hover:shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.08)] transition-shadow relative ${className}`}
      >
        {/* Icon */}
        <div className="border-[#f2f2f2] border-[0.5px] border-solid flex items-center p-[5px] rounded-[10px] mb-[24px] w-fit">
          <div className="bg-[#faf9f6] border-[#f2f2f2] border-[0.5px] border-solid flex items-center rounded-[10px] w-[55px] h-[55px] justify-center text-[#513392]">
            <div className="w-[32px] h-[32px] flex items-center justify-center">
              {icon}
            </div>
          </div>
        </div>

        {/* Title and Description */}
        <div className="flex flex-col gap-[14px] mb-[20px]">
          <h3 className="font-helvetica text-[24px] font-medium leading-[28px] tracking-[-0.48px] text-[#162447]">
            {title}
          </h3>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
            {description}
          </p>
        </div>

        {/* Top Courses and Popular Careers */}
        <div className="flex flex-col gap-[10px]">
          {/* Top Courses */}
          <div className="flex items-center justify-between group cursor-pointer">
            <span className="font-poppins text-[16px] leading-[20px] text-[#162447]">
              Top Courses: {topCourses}
            </span>
            <button
              type="button"
              aria-label={`View top courses for ${title}`}
              className="border-[#dac9ff] border-[0.5px] border-solid flex items-center p-[4px] rounded-[40px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#767e92] group-hover:text-[#513392] transition-colors"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>

          {/* Divider */}
          <div className="h-[0.5px] bg-[#e2e4e8] w-full" />

          {/* Popular Careers */}
          <div className="flex items-center justify-between group cursor-pointer">
            <span className="font-poppins text-[16px] leading-[20px] text-[#162447]">
              Popular Careers: {popularCareers}
            </span>
            <button
              type="button"
              aria-label={`View popular careers for ${title}`}
              className="border-[#dac9ff] border-[0.5px] border-solid flex items-center p-[4px] rounded-[40px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-[#767e92] group-hover:text-[#513392] transition-colors"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }
);

StreamCard.displayName = "StreamCard";

export default StreamCard;
