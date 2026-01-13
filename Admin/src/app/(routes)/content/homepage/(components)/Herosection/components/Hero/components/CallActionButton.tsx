"use client";

import React, { useState } from "react";
import { Link2 } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { ContentSection } from "@/src/components/ui/ContentSection";

export default function CallActionButton() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryText, setPrimaryText] = useState("Start Exploring");
    const [primaryLink, setPrimaryLink] = useState("/colleges");
    const [secondaryText, setSecondaryText] = useState("Compare Colleges");
    const [secondaryLink, setSecondaryLink] = useState("/Compare");

    return (
        <ContentSection
            id="cta"
            title="Call-to-Action Buttons"
            description="Configure buttons that drive user actions"
            icon={<Link2 className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <FormField label="Primary Button Text" name="primaryText" className="space-y-1">
                    <Input
                        id="primaryText"
                        value={primaryText}
                        onChange={(e) => setPrimaryText(e.target.value)}
                        placeholder="Enter button text"
                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                    />
                </FormField>

                <FormField label="Primary Button Link" name="primaryLink" className="space-y-1">
                    <Input
                        id="primaryLink"
                        value={primaryLink}
                        onChange={(e) => setPrimaryLink(e.target.value)}
                        placeholder="/path"
                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                    />
                </FormField>

                <FormField label="Secondary Button Text" name="secondaryText" className="space-y-1">
                    <Input
                        id="secondaryText"
                        value={secondaryText}
                        onChange={(e) => setSecondaryText(e.target.value)}
                        placeholder="Enter button text"
                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                    />
                </FormField>

                <FormField label="Secondary Button Link" name="secondaryLink" className="space-y-1">
                    <Input
                        id="secondaryLink"
                        value={secondaryLink}
                        onChange={(e) => setSecondaryLink(e.target.value)}
                        placeholder="/path"
                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                    />
                </FormField>
            </div>
        </ContentSection>
    );
}