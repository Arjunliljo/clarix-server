"use client";

import { useState } from "react";
import { collegesDummyData } from "@/src/lib/dummyData";
import { SearchAndFilterBar } from "./SearchAndFilterBar";
import { CollegeListItem } from "./CollegeListItem";
import { SectionContainer } from "@/src/components/ui/SectionContainer";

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
    <SectionContainer>
      <div className="flex flex-col gap-4">
        <SearchAndFilterBar activeTab={activeTab} onTabChange={setActiveTab} />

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
    </SectionContainer>
  );
}
