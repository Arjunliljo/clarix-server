"use client";

import { useState } from "react";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { Filter } from "@/src/components/ui/Filter";
import { CourseListItem } from "./CourseListItem";

// Dummy filter options
const filterOptions = [
    { label: "All Types", value: "all" },
    { label: "Undergraduate", value: "undergraduate" },
    { label: "Postgraduate", value: "postgraduate" },
    { label: "Diploma", value: "diploma" },
    { label: "Certificate", value: "certificate" },
];

// Dummy courses data
const dummyCourses = [
    {
        _id: "1",
        name: "Bachelor of Technology in Computer Science",
        college: "IIT Bombay",
        duration: "4 Years",
        type: "Undergraduate",
        students: 240,
        fees: "₹2,00,000/year",
        rating: 4.8,
    },
    {
        _id: "2",
        name: "Master of Business Administration",
        college: "IIM Ahmedabad",
        duration: "2 Years",
        type: "Postgraduate",
        students: 380,
        fees: "₹23,00,000/year",
        rating: 4.9,
    },
    {
        _id: "3",
        name: "Bachelor of Medicine and Bachelor of Surgery",
        college: "AIIMS Delhi",
        duration: "5.5 Years",
        type: "Undergraduate",
        students: 100,
        fees: "₹1,390/year",
        rating: 5.0,
    },
    {
        _id: "4",
        name: "Diploma in Mechanical Engineering",
        college: "Delhi Polytechnic",
        duration: "3 Years",
        type: "Diploma",
        students: 180,
        fees: "₹45,000/year",
        rating: 4.2,
    },
    {
        _id: "5",
        name: "Master of Computer Applications",
        college: "NIT Trichy",
        duration: "3 Years",
        type: "Postgraduate",
        students: 120,
        fees: "₹1,50,000/year",
        rating: 4.6,
    },
];

export function CoursesList() {
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
    const [currentFilter, setCurrentFilter] = useState("all");

    const toggleSelection = (id: string) => {
        setSelectedCourses((prev) =>
            prev.includes(id)
                ? prev.filter((courseId) => courseId !== id)
                : [...prev, id]
        );
    };

    const handleTypeSelection = (value: string) => {
        setCurrentFilter(value);
    };

    // Filter courses based on selected type
    const filteredCourses =
        currentFilter === "all"
            ? dummyCourses
            : dummyCourses.filter(
                (course) => course.type.toLowerCase() === currentFilter
            );

    return (
        <SectionContainer>
            <div className="flex flex-col gap-4">
                <SectionSearchAndFilterHeader>
                    <Filter
                        defaultValue="All Types"
                        options={filterOptions}
                        onValueChange={handleTypeSelection}
                    />
                </SectionSearchAndFilterHeader>

                <div className="flex flex-col gap-2">
                    {filteredCourses.map((course, index) => (
                        <CourseListItem
                            key={course._id}
                            course={course}
                            isSelected={selectedCourses.includes(course._id)}
                            onToggleSelection={toggleSelection}
                            showDivider={index < filteredCourses.length - 1}
                        />
                    ))}
                </div>
            </div>
        </SectionContainer>
    );
}
