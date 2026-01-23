"use client";

import { useState } from "react";
import { CollegeListItem } from "./CollegeListItem";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { filterOptions } from "../../exams/data/data";
import { Filter } from "@/src/components/ui/Filter";
import CollegeCourseToggle from "./CollegeCourseToggle";
import { useColleges } from "@/src/servicesHooks/collegeHooks/useCollege";
import Loader from "@/src/components/common/Loader";
import { setCurrentType } from "@/src/store/slices/collegeSlice";
import { useAppDispatch } from "@/src/store/hooks";

export function CollegesList() {
  const dispatch = useAppDispatch();
  const { data, isLoading, error } = useColleges();
  const colleges = data?.data?.colleges;
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedColleges((prev) =>
      prev.includes(id)
        ? prev.filter((collegeId) => collegeId !== id)
        : [...prev, id]
    );
  };

  const handleTypeSelection = (value: string) => {
    dispatch(setCurrentType(value));
  };

  return (
    <SectionContainer>
      <div className="flex flex-col gap-4">
        <SectionSearchAndFilterHeader
          headerMiddleContent={<CollegeCourseToggle />}
        >
          <Filter
            defaultValue="All Types"
            options={filterOptions}
            onValueChange={handleTypeSelection}
          />
        </SectionSearchAndFilterHeader>

        {isLoading && <Loader />}

        <div className="flex flex-col gap-2">
          {colleges?.map((college, index) => (
            <CollegeListItem
              key={college?._id}
              college={college}
              isSelected={selectedColleges.includes(college?._id)}
              onToggleSelection={toggleSelection}
              showDivider={index < colleges?.length - 1}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
