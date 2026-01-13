"use client";

import React, { useState } from "react";
import { Type } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";

export default function Headlines() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [primaryHeadline, setPrimaryHeadline] = useState("Your Dreams Deserve the Right Direction");
    const [subHeadline, setSubHeadline] = useState("Where Verified Data Meets Real Student Voices");
    const [paragraph, setParagraph] = useState(
        "Make confident education decisions with verified data, authentic peer reviews, scholarships, and job outcomes all in one platform built for Indian students."
    );

    const limits = {
        primary: 50,
        sub: 80,
        paragraph: 200,
    };

    return (
        <Accordion type="single" collapsible defaultValue="headlines" className="w-full">
            <AccordionItem value="headlines" className="bg-white border border-[#DEE7E4] rounded-[16px] shadow-[1px_6px_30px_0px_rgba(0,0,0,0.03)] overflow-hidden border-none px-5 py-1">
                <AccordionTrigger className="hover:no-underline py-4" showIcon={true}>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                            <Type className="w-4 h-4 text-[#10B981]" />
                        </div>
                        <div className="text-left">
                            <h2 className="text-[14px] font-semibold text-[#364440]">Headlines</h2>
                            <p className="text-[12px] text-[#868F8B] font-normal mt-0.5">
                                Main text that appears prominently in the hero section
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
                    <div className="space-y-4 pt-1">
                        <div>
                            <FormField
                                label="Primary Headline"
                                name="primaryHeadline"
                                className="space-y-2"
                            >
                                <Input
                                    id="primaryHeadline"
                                    value={primaryHeadline}
                                    onChange={(e) => setPrimaryHeadline(e.target.value)}
                                    placeholder="Enter primary headline"
                                    maxLength={limits.primary}
                                    className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                />
                            </FormField>
                            <div className="flex justify-end mt-1">
                                <span className="text-[11px] text-[#868F8B]">
                                    {primaryHeadline.length.toString().padStart(2, '0')}/{limits.primary} characters
                                </span>
                            </div>
                        </div>

                        <div>
                            <FormField
                                label="Sub headline"
                                name="subHeadline"
                                className="space-y-1"
                            >
                                <Input
                                    id="subHeadline"
                                    value={subHeadline}
                                    onChange={(e) => setSubHeadline(e.target.value)}
                                    placeholder="Enter sub headline"
                                    maxLength={limits.sub}
                                    className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                />
                            </FormField>
                            <div className="flex justify-end mt-1">
                                <span className="text-[11px] text-[#868F8B]">
                                    {subHeadline.length.toString().padStart(2, '0')}/{limits.sub} characters
                                </span>
                            </div>
                        </div>

                        <div>
                            <FormField
                                label="Paragraph"
                                name="paragraph"
                                className="space-y-1"
                            >
                                <Textarea
                                    id="paragraph"
                                    value={paragraph}
                                    onChange={(e) => setParagraph(e.target.value)}
                                    placeholder="Enter paragraph text"
                                    maxLength={limits.paragraph}
                                    className="min-h-[100px] border-[#DEE7E4] focus-visible:ring-[#10B981] resize-none py-2.5"
                                />
                            </FormField>
                            <div className="flex justify-end mt-1.5">
                                <span className="text-[12px] text-[#868F8B]">
                                    {paragraph.length.toString().padStart(2, '0')}/{limits.paragraph} characters
                                </span>
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}