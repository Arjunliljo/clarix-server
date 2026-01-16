"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function Headline() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Empowering Students to Make Smarter Education Decisions");
    const [subHeadline, setSubHeadline] = useState(
        "Clarix Education is India’s most transparent, student-first platform to search, compare, and review colleges, courses, exams, scholarships, and career paths — all backed by verified data and real student experiences."
    );

    return (
        <ContentSection
            id="about-hero-headlines"
            title="Hero Sections"
            description="Main text that appears prominently in the hero section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-6">
                <CounterField
                    label="Primary Headline"
                    value={primaryHeadline}
                    onChange={setPrimaryHeadline}
                    maxLength={100}
                    placeholder="Enter primary headline"
                />

                <CounterField
                    label="Sub headline"
                    value={subHeadline}
                    onChange={setSubHeadline}
                    maxLength={350}
                    placeholder="Enter sub headline"
                    isTextArea
                    className="min-h-[120px]"
                />
            </div>
        </ContentSection>
    );
}
