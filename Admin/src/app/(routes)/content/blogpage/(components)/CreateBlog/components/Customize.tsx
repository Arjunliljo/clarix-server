import React, { useState } from "react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import Toolbar from "./Toolbar";
import { cn } from "@/lib/utils";

export default function Customize() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [content, setContent] = useState("");

    return (
        <ContentSection
            id="customize-blog"
            title=""
            description=""
            icon={<Toolbar />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
            className="customize-section"
        >

            <div className="space-y-6 pt-2">
                <CounterField
                    label="Sub headline"
                    value={content}
                    onChange={setContent}
                    maxLength={200}
                    placeholder="Enter rich text content..."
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

