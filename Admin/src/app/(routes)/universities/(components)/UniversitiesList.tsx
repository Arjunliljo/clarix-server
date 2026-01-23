"use client";

import { useState } from "react";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { Filter } from "@/src/components/ui/Filter";
import { UniversityListItem } from "./UniversityListItem";

// Dummy filter options
const filterOptions = [
    { label: "All Types", value: "all" },
    { label: "Central", value: "central" },
    { label: "State", value: "state" },
    { label: "Private", value: "private" },
    { label: "Deemed", value: "deemed" },
];

// Dummy universities data
const dummyUniversities = [
    {
        _id: "1",
        name: "University of Delhi",
        location: "New Delhi, Delhi",
        type: "Central",
        affiliatedColleges: 91,
        students: 132000,
        established: 1922,
        rating: 4.5,
    },
    {
        _id: "2",
        name: "Anna University",
        location: "Chennai, Tamil Nadu",
        type: "State",
        affiliatedColleges: 589,
        students: 250000,
        established: 1978,
        rating: 4.3,
    },
    {
        _id: "3",
        name: "Savitribai Phule Pune University",
        location: "Pune, Maharashtra",
        type: "State",
        affiliatedColleges: 612,
        students: 307000,
        established: 1949,
        rating: 4.2,
    },
    {
        _id: "4",
        name: "Manipal Academy of Higher Education",
        location: "Manipal, Karnataka",
        type: "Deemed",
        affiliatedColleges: 28,
        students: 60000,
        established: 1953,
        rating: 4.6,
    },
    {
        _id: "5",
        name: "Lovely Professional University",
        location: "Phagwara, Punjab",
        type: "Private",
        affiliatedColleges: 0,
        students: 30000,
        established: 2005,
        rating: 4.1,
    },
];

export function UniversitiesList() {
    const [selectedUniversities, setSelectedUniversities] = useState<string[]>([]);
    const [currentFilter, setCurrentFilter] = useState("all");

    const toggleSelection = (id: string) => {
        setSelectedUniversities((prev) =>
            prev.includes(id)
                ? prev.filter((universityId) => universityId !== id)
                : [...prev, id]
        );
    };

    const handleTypeSelection = (value: string) => {
        setCurrentFilter(value);
    };

    // Filter universities based on selected type
    const filteredUniversities =
        currentFilter === "all"
            ? dummyUniversities
            : dummyUniversities.filter(
                (university) => university.type.toLowerCase() === currentFilter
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
                    {filteredUniversities.map((university, index) => (
                        <UniversityListItem
                            key={university._id}
                            university={university}
                            isSelected={selectedUniversities.includes(university._id)}
                            onToggleSelection={toggleSelection}
                            showDivider={index < filteredUniversities.length - 1}
                        />
                    ))}
                </div>
            </div>
        </SectionContainer>
    );
}
