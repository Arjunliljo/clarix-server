"use client";

import React, { useState } from "react";
import { Type, ImageIcon } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { UploadZone } from "@/src/components/ui/FileUpload";

export default function SecondSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [headline, setHeadline] = useState("Who We Are");
    const [paragraph, setParagraph] = useState("");
    const [mission, setMission] = useState("");
    const [vision, setVision] = useState("");

    return (
        <ContentSection
            id="about-second-section"
            title="Second Section"
            description="Main text that appears prominently in the who we are section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-6">
                <CounterField
                    label="Primary Headline"
                    value={headline}
                    onChange={setHeadline}
                    maxLength={100}
                    placeholder="Enter primary headline"
                />

                <CounterField
                    label="Paragraph"
                    value={paragraph}
                    onChange={setParagraph}
                    maxLength={1000}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[150px]"
                />

                <CounterField
                    label="Our Mission"
                    value={mission}
                    onChange={setMission}
                    maxLength={500}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[100px]"
                />

                <CounterField
                    label="Our Vision"
                    value={vision}
                    onChange={setVision}
                    maxLength={500}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[100px]"
                />

                <div className="space-y-4">
                    <label className="text-sm font-medium text-[#364440]">Upload Image</label>
                    <UploadZone
                        id="about-second-section-image"
                        title="Drag and drop or click to upload"
                        description="PNG up to 5MB each"
                        icon={
                            <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center">
                                <ImageIcon className="w-5 h-5 text-[#10B981]" />
                            </div>
                        }
                        className="py-10"
                    />
                </div>
            </div>
        </ContentSection>
    );
}
