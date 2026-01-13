"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function StayUpdated() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Stay Ahead of Every Deadline");
    const [paragraph, setParagraph] = useState(
        "Track upcoming exams, results, and scholarship deadlines with live countdowns, eligibility info, and apply links."
    );

    return (
        <ContentSection
            id="stay-updated"
            title="Stay Updated"
            description="Main text that appears prominently in the third Section"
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