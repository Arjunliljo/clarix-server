"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function StudentStories() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Real Students. Real Experiences.");
    const [paragraph, setParagraph] = useState(
        "Over 1,00,000 verified reviews from real students across India — helping you make confident college choices."
    );

    return (
        <ContentSection
            id="student-stories"
            title="Student Stories"
            description="Main text that appears prominently in the fifth Section"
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