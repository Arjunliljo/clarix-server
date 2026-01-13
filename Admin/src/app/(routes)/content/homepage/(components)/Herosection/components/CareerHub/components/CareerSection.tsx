"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function CareerSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Kick-start Your Career with Verified Opportunities");
    const [paragraph, setParagraph] = useState(
        "Explore internships, part-time roles, and graduate jobs curated from verified colleges and recruiters."
    );

    return (
        <ContentSection
            id="career-hub"
            title="Career Hub"
            description="Main text that appears prominently in the forth Section"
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