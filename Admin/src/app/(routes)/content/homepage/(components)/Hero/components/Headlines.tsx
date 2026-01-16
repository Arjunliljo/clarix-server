"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function Headlines() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Your Dreams Deserve the Right Direction");
    const [subHeadline, setSubHeadline] = useState("Where Verified Data Meets Real Student Voices");
    const [paragraph, setParagraph] = useState(
        "Make confident education decisions with verified data, authentic peer reviews, scholarships, and job outcomes all in one platform built for Indian students."
    );

    return (
        <ContentSection
            id="headlines"
            title="Headlines"
            description="Main text that appears prominently in the hero section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <CounterField
                label="Primary Headline"
                value={primaryHeadline}
                onChange={setPrimaryHeadline}
                maxLength={50}
                placeholder="Enter primary headline"
            />

            <CounterField
                label="Sub headline"
                value={subHeadline}
                onChange={setSubHeadline}
                maxLength={80}
                placeholder="Enter sub headline"
            />

            <CounterField
                label="Paragraph"
                value={paragraph}
                onChange={setParagraph}
                maxLength={200}
                placeholder="Enter paragraph text"
                isTextArea
            />
        </ContentSection>
    );
}