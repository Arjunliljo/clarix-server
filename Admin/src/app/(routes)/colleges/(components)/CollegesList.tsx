"use client";

import { useState } from "react";
import { collegesDummyData } from "@/src/lib/dummyData";
import { CollegeListItem } from "./CollegeListItem";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { filterOptions } from "../../exams/data/data";
import { Filter } from "@/src/components/ui/Filter";
import CollegeCourseToggle from "./CollegeCourseToggle";

export function CollegesList() {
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
        <SectionSearchAndFilterHeader
          headerMiddleContent={<CollegeCourseToggle />}
        >
          <Filter
            options={filterOptions}
          />
          <Filter
            options={filterOptions}
          />
        </SectionSearchAndFilterHeader>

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
