"use client";

import React from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

interface HeadlinesProps {
    data: {
        isEnabled: boolean;
        primaryHeadline: string;
        subHeadline: string;
        paragraph: string;
    };
    updateData: (updates: Partial<HeadlinesProps['data']>) => void;
}

export default function Headlines({ data, updateData }: HeadlinesProps) {
    return (
        <ContentSection
            id="headlines"
            title="Headlines"
            description="Main text that appears prominently in the hero section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={data.isEnabled}
            onToggle={(enabled) => updateData({ isEnabled: enabled })}
        >
            <CounterField
                label="Primary Headline"
                value={data.primaryHeadline}
                onChange={(value) => updateData({ primaryHeadline: value })}
                maxLength={50}
                placeholder="Enter primary headline"
            />

            <CounterField
                label="Sub headline"
                value={data.subHeadline}
                onChange={(value) => updateData({ subHeadline: value })}
                maxLength={80}
                placeholder="Enter sub headline"
            />

            <CounterField
                label="Paragraph"
                value={data.paragraph}
                onChange={(value) => updateData({ paragraph: value })}
                maxLength={200}
                placeholder="Enter paragraph text"
                isTextArea
            />
        </ContentSection>
    );
}