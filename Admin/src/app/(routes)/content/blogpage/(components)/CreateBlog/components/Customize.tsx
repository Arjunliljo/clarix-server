"use client";

import React from "react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import Toolbar from "./Toolbar";

interface CustomizeProps {
    content: string;
    onChange: (value: string) => void;
}

export default function Customize({ content, onChange }: CustomizeProps) {
    return (
        <ContentSection
            id="customize-blog"
            title=""
            description=""
            icon={<Toolbar />}
            className="customize-section"
        >
            <div className="space-y-6 pt-2">
                <CounterField
                    label="Content"
                    value={content}
                    onChange={onChange}
                    maxLength={5000}
                    placeholder="Enter blog content..."
                    isTextArea
                    className="min-h-[200px] border-[#DEE7E4] rounded-[8px] focus-visible:ring-[#10B981]"
                />
            </div>
            <style jsx global>{`
                .customize-section .bg-gray-50 {
                    background-color: transparent !important;
                    padding: 0 !important;
                }
            `}</style>
        </ContentSection>
    );
}
