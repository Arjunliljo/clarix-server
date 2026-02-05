"use client";

import { Type, Globe2 } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import { JobItem } from "../types";

interface ThirdSectionProps {
    data: JobItem;
    onChange: (updates: Partial<JobItem>) => void;
}

export default function ThirdSection({ data, onChange }: ThirdSectionProps) {
    // Convert jobType from model format ("Full Time") to select format ("full-time")
    const jobTypeToSelectValue = (type: string) => {
        const mapping: Record<string, string> = {
            "Full Time": "full-time",
            "Part Time": "part-time",
            "Internship": "internship",
            "Contract": "contract",
            "Freelance": "freelance",
        };
        return mapping[type] || "";
    };

    // Convert select value to model format
    const selectValueToJobType = (value: string): JobItem["jobType"] => {
        const mapping: Record<string, JobItem["jobType"]> = {
            "full-time": "Full Time",
            "part-time": "Part Time",
            "internship": "Internship",
            "contract": "Contract",
            "freelance": "Freelance",
        };
        return mapping[value] || "Full Time";
    };

    // Convert aboutYou array to string (for textarea)
    const aboutYouString = Array.isArray(data.aboutYou) ? data.aboutYou.join("\n") : "";

    const jobTypeOptions = [
        { label: "Full-time", value: "full-time" },
        { label: "Part-time", value: "part-time" },
        { label: "Internship", value: "internship" },
        { label: "Contract", value: "contract" },
        { label: "Freelance", value: "freelance" },
    ];

    return (
        <ContentSection
            id="careers-third-section"
            title="Job Description 1"
            description="Main text that appears prominently in the who we are section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={data.enabled}
            onToggle={(enabled) => onChange({ enabled })}
        >
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Job Title</label>
                        <Input
                            placeholder="e.g. Software Developer Intern"
                            value={data.jobTitle}
                            onChange={(e) => onChange({ jobTitle: e.target.value })}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Company / Recruiter Name</label>
                        <Input
                            placeholder="Write company name"
                            value={data.companyName}
                            onChange={(e) => onChange({ companyName: e.target.value })}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Job Type</label>
                        <Select
                            placeholder="Select Type"
                            value={jobTypeToSelectValue(data.jobType)}
                            onValueChange={(value) => onChange({ jobType: selectValueToJobType(value) })}
                            options={jobTypeOptions}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Location</label>
                        <Input
                            placeholder="City / Remote / Hybrid"
                            value={data.location}
                            onChange={(e) => onChange({ location: e.target.value })}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="text-sm font-medium text-[#364440]">Company Website</label>
                    <div className="relative">
                        <Input
                            placeholder="https://clarixedu.com"
                            value={data.companyWebsite || ""}
                            onChange={(e) => onChange({ companyWebsite: e.target.value })}
                            className="h-[48px] pl-10 bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>

                <CounterField
                    label="About Job"
                    value={data.aboutJob || ""}
                    onChange={(value) => onChange({ aboutJob: value })}
                    maxLength={1000}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[150px]"
                />

                <CounterField
                    label="About you"
                    value={aboutYouString}
                    onChange={(value) => {
                        // Convert string to array by splitting on newlines
                        const aboutYouArray = value.split("\n").filter(line => line.trim() !== "");
                        onChange({ aboutYou: aboutYouArray });
                    }}
                    maxLength={1000}
                    placeholder="Enter a specification (press Enter for next point)"
                    isTextArea
                    className="min-h-[120px]"
                />
            </div>
        </ContentSection>
    );
}
