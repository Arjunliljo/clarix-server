"use client";

import { useState } from "react";
import { Type } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";

export default function Footer() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("");
    const [subHeadline, setSubHeadline] = useState("");
    const [location, setLocation] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [email, setEmail] = useState("clarix@gmail.com");

    return (
        <ContentSection
            id="footer-content"
            title="Footer"
            description="Manage footer content: Update legal text, social links, and branding. Changes preview live for seamless updates."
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

                <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Location</label>
                        <Input
                            placeholder="Location link"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Contact Number</label>
                        <Input
                            placeholder="Write Clarix Contact number"
                            value={contactNumber}
                            onChange={(e) => setContactNumber(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>

                <div className="w-1/2 pr-4">
                    <div className="space-y-3">
                        <label className="text-sm font-medium text-[#364440]">Email</label>
                        <Input
                            placeholder="clarix@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </div>
                </div>
            </div>
        </ContentSection>
    );
}
