"use client";

import React, { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function FaqSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Frequently Asked Questions");
    const [paragraph, setParagraph] = useState(
        "Find quick answers to the most common questions about admissions, courses, fees, placements, and campus facilities."
    );

    return (
        <ContentSection
            id="faq-section"
            title="FAQs"
            description="Main text that appears prominently in the seventh Section"
            icon={<MessageSquareText className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <CounterField
                label="Primary Headline"
                value={primaryHeadline}
                onChange={setPrimaryHeadline}
                maxLength={40}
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
