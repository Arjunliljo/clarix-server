"use client";

import { useState } from "react";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { Filter } from "@/src/components/ui/Filter";
import { RecruiterListItem } from "./RecruiterListItem";

// Dummy filter options
const filterOptions = [
    { label: "All Industries", value: "all" },
    { label: "IT & Software", value: "it" },
    { label: "Finance", value: "finance" },
    { label: "Manufacturing", value: "manufacturing" },
    { label: "Consulting", value: "consulting" },
];

// Dummy recruiters data based on the modal fields
const dummyRecruiters = [
    {
        _id: "1",
        companyName: "Google India",
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
        jobTitle: "Software Engineer",
        hiringDuration: "30 Days",
        industry: "IT & Software",
        activeJobs: 45,
        placedStudents: 234,
        avgPackage: "₹18 LPA",
    },
    {
        _id: "2",
        companyName: "Microsoft Corporation",
        logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
        jobTitle: "Cloud Solutions Architect",
        hiringDuration: "45 Days",
        industry: "IT & Software",
        activeJobs: 38,
        placedStudents: 189,
        avgPackage: "₹22 LPA",
    },
    {
        _id: "3",
        companyName: "Goldman Sachs",
        logo: "https://upload.wikimedia.org/wikipedia/commons/6/61/Goldman_Sachs.svg",
        jobTitle: "Financial Analyst",
        hiringDuration: "60 Days",
        industry: "Finance",
        activeJobs: 25,
        placedStudents: 156,
        avgPackage: "₹25 LPA",
    },
    {
        _id: "4",
        companyName: "Tata Consultancy Services",
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
        jobTitle: "Business Consultant",
        hiringDuration: "40 Days",
        industry: "Consulting",
        activeJobs: 120,
        placedStudents: 567,
        avgPackage: "₹7 LPA",
    },
    {
        _id: "5",
        companyName: "Reliance Industries",
        logo: "https://upload.wikimedia.org/wikipedia/en/3/3d/Reliance_Industries_Logo.svg",
        jobTitle: "Production Engineer",
        hiringDuration: "35 Days",
        industry: "Manufacturing",
        activeJobs: 32,
        placedStudents: 198,
        avgPackage: "₹9 LPA",
    },
];

export function RecruitersList() {
    const [selectedRecruiters, setSelectedRecruiters] = useState<string[]>([]);
    const [currentFilter, setCurrentFilter] = useState("all");

    const toggleSelection = (id: string) => {
        setSelectedRecruiters((prev) =>
            prev.includes(id)
                ? prev.filter((recruiterId) => recruiterId !== id)
                : [...prev, id]
        );
    };

    const handleIndustrySelection = (value: string) => {
        setCurrentFilter(value);
    };

    // Filter recruiters based on selected industry
    const filteredRecruiters =
        currentFilter === "all"
            ? dummyRecruiters
            : dummyRecruiters.filter(
                (recruiter) => recruiter.industry.toLowerCase().replace(" & ", "") === currentFilter
            );

    return (
        <SectionContainer>
            <div className="flex flex-col gap-4">
                <SectionSearchAndFilterHeader>
                    <Filter
                        defaultValue="All Industries"
                        options={filterOptions}
                        onValueChange={handleIndustrySelection}
                    />
                </SectionSearchAndFilterHeader>

                <div className="flex flex-col gap-2">
                    {filteredRecruiters.map((recruiter, index) => (
                        <RecruiterListItem
                            key={recruiter._id}
                            recruiter={recruiter}
                            isSelected={selectedRecruiters.includes(recruiter._id)}
                            onToggleSelection={toggleSelection}
                            showDivider={index < filteredRecruiters.length - 1}
                        />
                    ))}
                </div>
            </div>
        </SectionContainer>
    );
}
