"use client";

import React from "react";
import Image from "next/image";
import { CloseIcon, PlusIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { College } from "../CompareView";

interface CompareTableHeaderProps {
  colleges: College[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onRemove?: (id: string) => void;
  onAddCollege?: () => void;
  onClearAll?: () => void;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "courses", label: "Courses & Eligibility" },
  { id: "fees", label: "Fee Structure" },
  { id: "placements", label: "Placements" },
  { id: "campus", label: "Campus & Facilities" },
  { id: "reviews", label: "Student Reviews" },
  { id: "admissions", label: "Admissions" },
];

export default function CompareTableHeader({
  colleges,
  activeTab,
  onTabChange,
  onRemove,
  onAddCollege,
  onClearAll,
}: CompareTableHeaderProps) {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-[0_2px_8px_0_rgba(0,0,0,0.08)]">
      <ContentWrapper className="py-4 lg:py-6">
        {/* Tabs Section */}
        <div className="flex items-center justify-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center justify-center px-4 py-2 rounded-[30px] border-[0.5px] transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-[#513392] border-[#dac9ff] text-white"
                      : "bg-white border-[#e2e4e8] text-[#767e92] hover:border-[#513392]/30"
                  }`}
                >
                  <span className="font-poppins text-[14px] leading-[20px]">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Colleges Section */}
        <div className="flex items-start gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {/* College Cards */}
          {colleges.map((college) => (
            <div
              key={college.id}
              className="shrink-0 w-[280px] lg:w-[320px] bg-white border border-[#e2e4e8] rounded-[12px] overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* College Image */}
              <div className="relative w-full h-[120px] bg-gradient-to-br from-[#513392] to-[#6846b6]">
                {college.image && (
                  <Image
                    src={college.image}
                    alt={college.name}
                    fill
                    className="object-cover"
                  />
                )}
                {/* Remove Button */}
                {onRemove && (
                  <button
                    onClick={() => onRemove(college.id)}
                    className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white rounded-full transition-colors"
                    aria-label={`Remove ${college.name}`}
                  >
                    <CloseIcon width={16} height={16} fill="#162447" />
                  </button>
                )}
              </div>

              {/* College Info */}
              <div className="p-4">
                {/* Logo */}
                {college.logo && (
                  <div className="relative w-16 h-16 mb-3 mx-auto">
                    <Image
                      src={college.logo}
                      alt={`${college.name} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

                {/* College Name */}
                <h3 className="font-helvetica font-medium text-[16px] leading-[24px] text-[#162447] text-center mb-2 line-clamp-2 min-h-[48px]">
                  {college.name}
                </h3>

                {/* Location */}
                {college.location && (
                  <p className="font-poppins text-[12px] leading-[18px] text-[#767e92] text-center">
                    {college.location}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Add College Button */}
          {colleges.length < 4 && onAddCollege && (
            <button
              onClick={onAddCollege}
              className="shrink-0 w-[280px] lg:w-[320px] h-[240px] border-2 border-dashed border-[#e2e4e8] rounded-[12px] flex flex-col items-center justify-center gap-3 hover:border-[#513392] hover:bg-[#513392]/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-[#513392]/10 group-hover:bg-[#513392]/20 flex items-center justify-center transition-colors">
                <PlusIcon width={24} height={24} fill="#513392" />
              </div>
              <span className="font-poppins text-[14px] leading-[20px] text-[#513392] font-medium">
                Add College
              </span>
              <span className="font-poppins text-[12px] leading-[18px] text-[#767e92] text-center px-4">
                Compare up to 4 colleges
              </span>
            </button>
          )}

          {/* Clear All Button */}
          {colleges.length > 0 && onClearAll && (
            <button
              onClick={onClearAll}
              className="shrink-0 self-center px-4 py-2 border border-[#e2e4e8] rounded-[8px] hover:border-[#ef4444] hover:bg-[#ef4444]/5 transition-all"
            >
              <span className="font-poppins text-[14px] leading-[20px] text-[#ef4444] whitespace-nowrap">
                Clear All
              </span>
            </button>
          )}
        </div>
      </ContentWrapper>
    </div>
  );
}
