"use client";

import React, { useState } from "react";
import { Link2 } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/lib/utils";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";

export default function CallActionButton() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryText, setPrimaryText] = useState("Start Exploring");
    const [primaryLink, setPrimaryLink] = useState("/colleges");
    const [secondaryText, setSecondaryText] = useState("Compare Colleges");
    const [secondaryLink, setSecondaryLink] = useState("/Compare");

    return (
        <Accordion type="single" collapsible defaultValue="cta" className="w-full">
            <AccordionItem value="cta" className="bg-white border border-[#DEE7E4] rounded-[16px] shadow-[1px_6px_30px_0px_rgba(0,0,0,0.03)] overflow-hidden border-none px-5 py-1">
                <AccordionTrigger className="hover:no-underline py-4" showIcon={true}>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                            <Link2 className="w-4 h-4 text-[#10B981]" />
                        </div>
                        <div className="text-left">
                            <h2 className="text-[14px] font-semibold text-[#364440]">Call-to-Action Buttons</h2>
                            <p className="text-[12px] text-[#868F8B] font-normal mt-0.5">
                                Configure buttons that drive user actions
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 mr-4 ml-auto" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsEnabled(!isEnabled)}
                            className={cn(
                                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                                isEnabled ? "bg-[#10B981]" : "bg-gray-200"
                            )}
                        >
                            <span
                                className={cn(
                                    "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform",
                                    isEnabled ? "translate-x-5" : "translate-x-0"
                                )}
                            />
                        </button>
                        <span className="text-sm font-normal text-[#868F8B]">Enabled</span>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="pb-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-1">
                        <FormField
                            label="Primary Button Text"
                            name="primaryText"
                            className="space-y-1"
                        >
                            <Input
                                id="primaryText"
                                value={primaryText}
                                onChange={(e) => setPrimaryText(e.target.value)}
                                placeholder="Enter button text"
                                className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </FormField>

                        <FormField
                            label="Primary Button Link"
                            name="primaryLink"
                            className="space-y-1"
                        >
                            <Input
                                id="primaryLink"
                                value={primaryLink}
                                onChange={(e) => setPrimaryLink(e.target.value)}
                                placeholder="/path"
                                className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </FormField>

                        <FormField
                            label="Secondary Button Text"
                            name="secondaryText"
                            className="space-y-1"
                        >
                            <Input
                                id="secondaryText"
                                value={secondaryText}
                                onChange={(e) => setSecondaryText(e.target.value)}
                                placeholder="Enter button text"
                                className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </FormField>

                        <FormField
                            label="Secondary Button Link"
                            name="secondaryLink"
                            className="space-y-1"
                        >
                            <Input
                                id="secondaryLink"
                                value={secondaryLink}
                                onChange={(e) => setSecondaryLink(e.target.value)}
                                placeholder="/path"
                                className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                            />
                        </FormField>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}