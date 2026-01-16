"use client";

import { useState } from "react";
import { Type, ImageIcon } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { UploadZone } from "@/src/components/ui/FileUpload";

export default function SecondSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [headline, setHeadline] = useState("Our People Make Clarix What It Is");
    const [paragraph, setParagraph] = useState(
        "EnAt Clarix, our strength lies in our people — a young, energetic, and purpose-driven team committed to improving how students across India make education decisions. We come from diverse backgrounds, disciplines, and cities, but we share one belief: every student deserves clarity, transparency, and opportunity. Our people work with empathy, ownership, and creativity to build a platform that genuinely helps learners discover their future with confidence.\nWe brainstorm together, design together, fail together, learn together — and celebrate every small win as a team. When you join Clarix, you’re not just joining a company. You’re joining a community built on trust, passion, and a shared mission to change lives."
    );

    return (
        <ContentSection
            id="careers-second-section"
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
                    placeholder="Enter the headline"
                />

                <CounterField
                    label="Paragraph"
                    value={paragraph}
                    onChange={setParagraph}
                    maxLength={1000}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[200px]"
                />

                <div className="space-y-4">
                    <label className="text-sm font-medium text-[#364440]">Upload Image</label>
                    <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                            <UploadZone
                                key={i}
                                id={`careers-upload-${i}`}
                                title={
                                    <span className="text-[11px] text-[#364440] font-normal leading-tight block px-2">
                                        Drag and drop or click to upload
                                    </span>
                                }
                                description={
                                    <span className="text-[10px] text-[#868F8B] font-normal mt-1 block">
                                        JPG, PNG up to 5MB each
                                    </span>
                                }
                                icon={
                                    <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center">
                                        <ImageIcon className="w-5 h-5 text-[#10B981]" />
                                    </div>
                                }
                                className="aspect-square !p-0 py-6 !bg-white border-[#DEE7E4] border-dashed rounded-[12px]"
                            />
                        ))}
                    </div>
                </div>

            </div>
        </ContentSection>
    );
}
