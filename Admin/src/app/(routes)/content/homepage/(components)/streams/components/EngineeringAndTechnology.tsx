"use client";

import React, { useState } from "react";
import { Type, Link2 } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function EngineeringAndTechnology() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [subHeadline, setSubHeadline] = useState("Build solutions, innovate, and shape the future of tech.");

    // Top Courses
    const [topCoursesText, setTopCoursesText] = useState("B.Tech, CSE, AI & DS");
    const [topCoursesLink, setTopCoursesLink] = useState("/colleges");

    // Popular Careers
    const [popularCareersText, setPopularCareersText] = useState("Software Engineer, Data Analyse");
    const [popularCareersLink, setPopularCareersLink] = useState("/Compare");

    return (
        <ContentSection
            id="engineering"
            title="Engineering & Technology"
            description="Streams 1"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <CounterField
                label="Sub headline"
                value={subHeadline}
                onChange={setSubHeadline}
                maxLength={80}
                placeholder="Enter sub headline"
            />

            {/* CTA Internal Section */}
            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                        <Link2 className="w-4 h-4 text-[#10B981]" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-[13px] font-semibold text-[#364440]">Call-to-Action Buttons</h3>
                        <p className="text-[11px] text-[#868F8B] font-normal">
                            Configure buttons that drive user actions
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    <FormField label="Top Courses Button" name="topCoursesText" className="space-y-1">
                        <Input
                            id="topCoursesText"
                            value={topCoursesText}
                            onChange={(e) => setTopCoursesText(e.target.value)}
                            placeholder="Enter button text"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Primary Button Link" name="topCoursesLink" className="space-y-1">
                        <Input
                            id="topCoursesLink"
                            value={topCoursesLink}
                            onChange={(e) => setTopCoursesLink(e.target.value)}
                            placeholder="/path"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Popular Careers Button" name="popularCareersText" className="space-y-1">
                        <Input
                            id="popularCareersText"
                            value={popularCareersText}
                            onChange={(e) => setPopularCareersText(e.target.value)}
                            placeholder="Enter button text"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Primary Button Link" name="popularCareersLink" className="space-y-1">
                        <Input
                            id="popularCareersLink"
                            value={popularCareersLink}
                            onChange={(e) => setPopularCareersLink(e.target.value)}
                            placeholder="/path"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>
                </div>
            </div>
        </ContentSection>
    );
}