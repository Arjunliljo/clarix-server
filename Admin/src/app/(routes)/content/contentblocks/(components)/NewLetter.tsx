"use client";

import { useState } from "react";
import { Type, Link2 } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";

export default function NewLetter() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Ready to Find Your Perfect College?");
    const [subHeadline, setSubHeadline] = useState("Join thousands of students who found their dream college through Clarix Education");
    const [buttonText, setButtonText] = useState("Start Your Search");
    const [buttonLink, setButtonLink] = useState("/colleges");

    return (
        <ContentSection
            id="newsletter-content"
            title="News Letter"
            description="Main text that appears prominently in the who we are section"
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

                <div className="pt-4 border-t border-[#DEE7E4]">
                    <div className="flex items-center gap-2 mb-1">
                        <Link2 className="w-5 h-5 text-[#10B981]" />
                        <h3 className="text-[16px] font-semibold text-[#364440]">Call-to-Action Buttons</h3>
                    </div>
                    <p className="text-[14px] text-[#868F8B] mb-6">Configure buttons that drive user actions</p>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-[#364440]">Primary Button</label>
                            <Input
                                placeholder="Button text"
                                value={buttonText}
                                onChange={(e) => setButtonText(e.target.value)}
                                className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-[#364440]">Primary Button Link</label>
                            <Input
                                placeholder="Link (e.g. /colleges)"
                                value={buttonLink}
                                onChange={(e) => setButtonLink(e.target.value)}
                                className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </ContentSection>
    );
}
