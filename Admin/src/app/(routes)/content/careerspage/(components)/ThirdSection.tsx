"use client";

import { useState } from "react";
import { Type, Globe2 } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";

export default function ThirdSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [jobTitle, setJobTitle] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [jobType, setJobType] = useState("");
    const [location, setLocation] = useState("");
    const [website, setWebsite] = useState("https://clarixedu.com");
    const [aboutJob, setAboutJob] = useState("");
    const [aboutYou, setAboutYou] = useState("");
    const [aboutRole, setAboutRole] = useState("");

    const jobTypeOptions = [
        { label: "Full-time", value: "full-time" },
        { label: "Part-time", value: "part-time" },
        { label: "Internship", value: "internship" },
        { label: "Freelance", value: "freelance" },
    ];

    return (
        <ContentSection
            id="careers-third-section"
            title="Job Description 1"
            description="Main text that appears prominently in the who we are section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Job Title</label>
                        <Input
                            placeholder="e.g. Software Developer Intern"
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Company / Recruiter Name</label>
                        <Input
                            placeholder="Write company name"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Job Type</label>
                        <Select
                            placeholder="Select Type"
                            value={jobType}
                            onValueChange={setJobType}
                            options={jobTypeOptions}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Location</label>
                        <Input
                            placeholder="City / Remote / Hybrid"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="text-sm font-medium text-[#364440]">Company Website</label>
                    <div className="relative">
                        <Input
                            placeholder="https://clarixedu.com"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="h-[48px] pl-10 bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>

                <CounterField
                    label="About Job"
                    value={aboutJob}
                    onChange={setAboutJob}
                    maxLength={1000}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[150px]"
                />

                <CounterField
                    label="About you"
                    value={aboutYou}
                    onChange={setAboutYou}
                    maxLength={1000}
                    placeholder="Enter a specification (press Enter for next point)"
                    isTextArea
                    className="min-h-[120px]"
                />

                <CounterField
                    label="About the role"
                    value={aboutRole}
                    onChange={setAboutRole}
                    maxLength={1000}
                    placeholder="Enter a specification (press Enter for next point)"
                    isTextArea
                    className="min-h-[120px]"
                />
            </div>
        </ContentSection>
    );
}
