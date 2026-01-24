"use client";

import { useState } from "react";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { Filter } from "@/src/components/ui/Filter";
import { StreamListItem } from "./StreamListItem";

// Dummy filter options
const filterOptions = [
    { label: "All Status", value: "all" },
    { label: "Enabled", value: "enabled" },
    { label: "Disabled", value: "disabled" },
];

// Dummy streams data matching the schema
const dummyStreams = [
    {
        _id: "1",
        title: "Engineering & Technology",
        subheadline: "Build solutions, innovate, and shape the future of tech.",
        image: "", // Use default icon
        enabled: true,
        callToActionButtons: {
            topCoursesButton: "B.Tech, CSE",
            topCoursesLink: "/courses/btech",
            popularCareersButton: "Software Engineer",
            popularCareersLink: "/careers/software-engineer"
        }
    },
    {
        _id: "2",
        title: "Management & Business",
        subheadline: "Lead organizations and drive business growth.",
        image: "",
        enabled: true,
        callToActionButtons: {
            topCoursesButton: "MBA, BBA",
            topCoursesLink: "/courses/mba",
            popularCareersButton: "Manager",
            popularCareersLink: "/careers/manager"
        }
    },
    {
        _id: "3",
        title: "Medical & Health Sciences",
        subheadline: "Heal the world and advance medical science.",
        image: "",
        enabled: false,
        callToActionButtons: {
            topCoursesButton: "MBBS, BDS",
            topCoursesLink: "/courses/mbbs",
            popularCareersButton: "Doctor",
            popularCareersLink: "/careers/doctor"
        }
    }
];

export function StreamsList() {
    const [selectedStreams, setSelectedStreams] = useState<string[]>([]);
    const [currentFilter, setCurrentFilter] = useState("all");

    const toggleSelection = (id: string) => {
        setSelectedStreams((prev) =>
            prev.includes(id)
                ? prev.filter((streamId) => streamId !== id)
                : [...prev, id]
        );
    };

    const handleFilterSelection = (value: string) => {
        setCurrentFilter(value);
    };

    // Filter
    const filteredStreams =
        currentFilter === "all"
            ? dummyStreams
            : currentFilter === 'enabled'
                ? dummyStreams.filter(s => s.enabled)
                : dummyStreams.filter(s => !s.enabled);

    return (
        <SectionContainer>
            <div className="flex flex-col gap-4">
                <SectionSearchAndFilterHeader>
                    <Filter
                        defaultValue="All Status"
                        options={filterOptions}
                        onValueChange={handleFilterSelection}
                    />
                </SectionSearchAndFilterHeader>

                <div className="flex flex-col gap-2">
                    {filteredStreams.map((stream, index) => (
                        <StreamListItem
                            key={stream._id}
                            stream={stream}
                            isSelected={selectedStreams.includes(stream._id)}
                            onToggleSelection={toggleSelection}
                            showDivider={index < filteredStreams.length - 1}
                        />
                    ))}
                </div>
            </div>
        </SectionContainer>
    );
}
