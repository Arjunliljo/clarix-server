"use client";

import React from "react";
import {
  OpenBookIcon,
  StarIcon,
  SuitCaseIcon,
  BuildingOneIcon,
  CalenderIcon,
  FundingIcon,
  ShieldIcon,
  CloseIcon,
} from "@/components/common/Icons";

type Tab = {
  id: string;
  label: string;
  icon: React.ComponentType<{ width?: number; height?: number; fill?: string }>;
};

const TABS: Tab[] = [
  { id: "overview", label: "Overview", icon: ShieldIcon },
  { id: "courses", label: "Courses & Eligibility", icon: OpenBookIcon },
  { id: "fees", label: "Fee Structure", icon: FundingIcon },
  { id: "placements", label: "Placements", icon: SuitCaseIcon },
  { id: "campus", label: "Campus & Facilities", icon: BuildingOneIcon },
  { id: "reviews", label: "Student Reviews", icon: StarIcon },
  { id: "admissions", label: "Admissions", icon: CalenderIcon },
];

interface CompareTabProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onClearAll?: () => void;
}

export default function CompareTab({
  activeTab,
  onTabChange,
  onClearAll,
}: CompareTabProps) {
  return (
    <div className="sticky top-0 z-40 bg-white w-full py-4 lg:py-6 border-b border-[#e2e4e8] shadow-[0_2px_8px_0_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-center gap-2 lg:gap-[18px] flex-wrap overflow-x-auto pb-2 scrollbar-hide px-4 lg:px-0">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          const iconFill = isActive ? "#FFFFFF" : "#767E92";
          const textColor = isActive ? "text-white" : "text-[#767e92]";

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-[4px] px-[10px] py-[8px] rounded-[30px] border-[0.5px] transition-all whitespace-nowrap ${
                isActive
                  ? "bg-[#513392] border-[#dac9ff] text-white"
                  : "bg-white border-[#e2e4e8] text-[#767e92] hover:border-[#513392]/30"
              }`}
            >
              <Icon width={20} height={20} fill={iconFill} />
              <span
                className={`font-poppins text-[14px] leading-[20px] ${textColor}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
        {/* Clear All Button */}
        {onClearAll && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 px-3 py-2 text-[#ef4444] hover:text-[#dc2626] transition-colors whitespace-nowrap ml-2"
          >
            <span className="font-poppins text-[14px] leading-[20px]">
              Clear all
            </span>
            <CloseIcon width={16} height={16} fill="#ef4444" />
          </button>
        )}
      </div>
    </div>
  );
}
