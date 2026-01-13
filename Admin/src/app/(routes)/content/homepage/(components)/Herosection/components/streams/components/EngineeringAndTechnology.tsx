"use client";

import React, { useState } from "react";
import { Type, Link2 } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/lib/utils";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";

export default function EngineeringAndTechnology() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [subHeadline, setSubHeadline] = useState("Build solutions, innovate, and shape the future of tech.");

    // Top Courses
    const [topCoursesText, setTopCoursesText] = useState("B.Tech, CSE, AI & DS");
    const [topCoursesLink, setTopCoursesLink] = useState("/colleges");

    // Popular Careers
    const [popularCareersText, setPopularCareersText] = useState("Software Engineer, Data Analyse");
    const [popularCareersLink, setPopularCareersLink] = useState("/Compare");

    const limits = {
        sub: 80,
    };

    return (
        <Accordion type="single" collapsible defaultValue="engineering" className="w-full">
            <AccordionItem value="engineering" className="bg-white border border-[#DEE7E4] rounded-[16px] shadow-[1px_6px_30px_0px_rgba(0,0,0,0.03)] overflow-hidden border-none px-5 py-1">
                <AccordionTrigger className="hover:no-underline py-4" showIcon={true}>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                            <Type className="w-4 h-4 text-[#10B981]" />
                        </div>
                        <div className="text-left">
                            <h2 className="text-[14px] font-semibold text-[#364440]">Engineering & Technology</h2>
                            <p className="text-[12px] text-[#868F8B] font-normal mt-0.5">
                                Streams 1
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 mr-4 ml-auto" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsEnabled(!isEnabled)}
                            className={cn(
                                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none",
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
                    <div className="space-y-6 pt-1">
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

                        {/* CTA Internal Section */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                                    <Link2 className="w-4 h-4 text-[#10B981]" />
                                </div>
                                <div className="text-left">
                                    <h3 className="text-[13px] font-semibold text-[#364440]">Call-to-Action Buttons</h3>
                                    <p className="text-[11px] text-[#868F8B] font-normal">
                                        Configure buttons that drive user actions
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                <FormField
                                    label="Top Courses Button"
                                    name="topCoursesText"
                                    className="space-y-1"
                                >
                                    <Input
                                        id="topCoursesText"
                                        value={topCoursesText}
                                        onChange={(e) => setTopCoursesText(e.target.value)}
                                        placeholder="Enter button text"
                                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                    />
                                </FormField>

                                <FormField
                                    label="Primary Button Link"
                                    name="topCoursesLink"
                                    className="space-y-1"
                                >
                                    <Input
                                        id="topCoursesLink"
                                        value={topCoursesLink}
                                        onChange={(e) => setTopCoursesLink(e.target.value)}
                                        placeholder="/path"
                                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                    />
                                </FormField>

                                <FormField
                                    label="Popular Careers Button"
                                    name="popularCareersText"
                                    className="space-y-1"
                                >
                                    <Input
                                        id="popularCareersText"
                                        value={popularCareersText}
                                        onChange={(e) => setPopularCareersText(e.target.value)}
                                        placeholder="Enter button text"
                                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                    />
                                </FormField>

                                <FormField
                                    label="Primary Button Link"
                                    name="popularCareersLink"
                                    className="space-y-1"
                                >
                                    <Input
                                        id="popularCareersLink"
                                        value={popularCareersLink}
                                        onChange={(e) => setPopularCareersLink(e.target.value)}
                                        placeholder="/path"
                                        className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                                    />
                                </FormField>
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}