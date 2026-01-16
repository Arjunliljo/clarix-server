"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function Headline() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Explore Guides, Insights & Stories to Shape Your Education Journey");
    const [subHeadline, setSubHeadline] = useState(
        "Stay updated with the latest exam news, college rankings, scholarships, career tips, and student experiences — all curated to help you make smarter decision"
    );

    return (
        <ContentSection
            id="blog-headlines"
            title="Headlines"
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
                    maxLength={250}
                    placeholder="Enter sub headline"
                    isTextArea
                />
            </div>
        </ContentSection>
    );
}
