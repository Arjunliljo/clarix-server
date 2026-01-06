"use client";

import { useState } from "react";
import { collegesDummyData } from "@/src/lib/dummyData";
import { SearchAndFilterBar } from "./SearchAndFilterBar";
import { CollegeListItem } from "./CollegeListItem";

export function CollegesList() {
  const [activeTab, setActiveTab] = useState<"Colleges" | "Courses">(
    "Colleges"
  );
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedColleges((prev) =>
      prev.includes(id)
        ? prev.filter((collegeId) => collegeId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="bg-white border border-[#a6c3b9]/30 border-solid rounded-[18px] p-5 ">
      <div className="flex flex-col gap-4">
        <SearchAndFilterBar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Colleges List */}
        <div className="flex flex-col gap-2">
          {collegesDummyData.map((college, index) => (
            <CollegeListItem
              key={college.id}
              college={college}
              isSelected={selectedColleges.includes(college.id)}
              onToggleSelection={toggleSelection}
              showDivider={index < collegesDummyData.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
