"use client";

import { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function HeroSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("");
    const [subHeadline, setSubHeadline] = useState("");

    return (
        <ContentSection
            id="careers-hero-section"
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
                    placeholder="Enter the headline"
                />

                <CounterField
                    label="Sub headline"
                    value={subHeadline}
                    onChange={setSubHeadline}
                    maxLength={350}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[120px]"
                />
            </div>
        </ContentSection>
    );
}
