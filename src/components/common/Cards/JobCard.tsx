"use client";

import React from "react";

export interface JobCardProps {
  id?: number;
  title: string;
  company: string;
  logoUrl?: string;
  employmentType: string;
  salaryRange: string;
  location: string;
  postedTime: string;
  onApply?: () => void;
  onViewDetails?: () => void;
}

export default function JobCard({
  title,
  company,
  logoUrl,
  employmentType,
  salaryRange,
  location,
  postedTime,
  onApply,
  onViewDetails,
}: JobCardProps) {
  return (
    <div
      className="bg-[#fcfcfc] rounded-[20px] p-[14px] flex items-center justify-between gap-4 cursor-pointer hover:bg-[#f8f8f8] transition-colors"
      onClick={onViewDetails}
    >
      <div className="flex gap-[7.5px] items-center flex-1 min-w-0">
        {/* Company Logo */}
        <div className="w-[60px] h-[60px] rounded-[52px] bg-[#bbb] flex-shrink-0 overflow-hidden shadow-[0px_0.75px_3px_0px_rgba(0,0,0,0.05)]">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={company}
              className="w-full h-full object-cover rounded-[52px]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#513392] to-[#6a46c0] flex items-center justify-center rounded-[52px]">
              <span className="text-white font-medium text-lg">
                {company.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Job Info */}
        <div className="flex flex-col gap-[10px] flex-1 min-w-0">
          <h3 className="font-poppins font-medium text-[16px] leading-[20px] text-[#162447] break-words">
            {title}
          </h3>
          <p className="font-poppins text-[14px] leading-[20px] text-[#767e92] whitespace-nowrap overflow-hidden text-ellipsis">
            {company} <span>{employmentType}</span> {salaryRange}
          </p>
        </div>
      </div>

      {/* Location and Time */}
      <div className="flex flex-col gap-2 items-end text-right flex-shrink-0 w-[126px]">
        <p className="font-poppins text-[14px] leading-[20px] text-[#767e92] tracking-[-0.28px] whitespace-nowrap">
          {location}
        </p>
        <p className="font-poppins text-[12px] leading-[20px] text-[#767e92] tracking-[-0.24px]">
          {postedTime}
        </p>
      </div>
    </div>
  );
}
