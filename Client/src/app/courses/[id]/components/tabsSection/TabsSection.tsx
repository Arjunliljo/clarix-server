"use client";

import { useState } from "react";
import {
  DescriptionIcon,
  HighlightsIcon,
  KeyTakeawaysIcon,
  SyllabusIcon,
  CareerPathsIcon,
  CollegesIcon,
  ReviewsIcon,
  FAQIcon,
} from "@/components/common/Icons";

type Tab = {
  id: string;
  label: string;
  icon: React.ComponentType<{ width?: number; height?: number; fill?: string }>;
};

const TABS: Tab[] = [
  { id: "description", label: "Description", icon: DescriptionIcon },
  { id: "highlights", label: "View Highlights", icon: HighlightsIcon },
  { id: "takeaways", label: "Key Takeaways", icon: KeyTakeawaysIcon },
  { id: "syllabus", label: "Course Syllabus", icon: SyllabusIcon },
  { id: "career", label: "Career Paths", icon: CareerPathsIcon },
  { id: "colleges", label: "Colleges", icon: CollegesIcon },
  { id: "reviews", label: "Reviews", icon: ReviewsIcon },
  { id: "faq", label: "FAQ", icon: FAQIcon },
];

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="bg-white w-full py-8 relative mt-[150px] ">
      <div className="flex items-center justify-center gap-[18px] flex-wrap">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          const iconFill = isActive ? "#FFFFFF" : "#767E92";
          const textColor = isActive ? "text-white" : "text-[#767e92]";

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`hidden md:flex items-center gap-[4px] px-[10px] py-[8px] rounded-[50px] border-[0.5px] transition-all ${isActive
                ? "bg-[#513392] border-[#dac9ff]"
                : "bg-white border-[#e2e4e8]"
                }`}
            >
              <Icon width={20} height={20} fill={iconFill} />
              <span
                className={`text-[14px] leading-[20px] whitespace-nowrap ${textColor}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
