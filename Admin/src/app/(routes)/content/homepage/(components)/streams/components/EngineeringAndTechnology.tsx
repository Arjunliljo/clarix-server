"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Type, Link2 } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { HomePageState } from "../../../types";

interface StreamItemProps {
    item?: HomePageState["streams"]["items"][number];
    updateItem: (updates: Partial<HomePageState["streams"]["items"][number]>) => void;
}

type StreamCardMeta = {
    enabled: boolean;
    subHeadline: string;
    topCoursesText: string;
    topCoursesLink: string;
    popularCareersText: string;
    popularCareersLink: string;
};

const DEFAULT_META: StreamCardMeta = {
    enabled: true,
    subHeadline: "Build solutions, innovate, and shape the future of tech.",
    topCoursesText: "B.Tech, CSE, AI & DS",
    topCoursesLink: "/colleges",
    popularCareersText: "Software Engineer, Data Analyse",
    popularCareersLink: "/Compare",
};

function safeParseMeta(iconValue?: string): StreamCardMeta {
    if (!iconValue) return DEFAULT_META;
    try {
        const parsed = JSON.parse(iconValue);
        return { ...DEFAULT_META, ...(parsed || {}) };
    } catch {
        return DEFAULT_META;
    }
}

export default function EngineeringAndTechnology({ item, updateItem }: StreamItemProps) {
    const initial = useMemo(() => safeParseMeta(item?.icon), [item?.icon]);

    const [isEnabled, setIsEnabled] = useState<boolean>(initial.enabled);
    const [subHeadline, setSubHeadline] = useState<string>(initial.subHeadline);
    const [topCoursesText, setTopCoursesText] = useState<string>(initial.topCoursesText);
    const [topCoursesLink, setTopCoursesLink] = useState<string>(initial.topCoursesLink);
    const [popularCareersText, setPopularCareersText] = useState<string>(initial.popularCareersText);
    const [popularCareersLink, setPopularCareersLink] = useState<string>(initial.popularCareersLink);

    // Ensure this item is represented in parent state (so it gets sent even if user doesn't touch fields)
    useEffect(() => {
        const meta: StreamCardMeta = {
            enabled: isEnabled,
            subHeadline,
            topCoursesText,
            topCoursesLink,
            popularCareersText,
            popularCareersLink,
        };
        updateItem({
            name: item?.name || "Engineering & Technology",
            // Store extra UI data as JSON string inside `icon` (schema expects string, so this stays compatible)
            icon: JSON.stringify(meta),
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const persist = (next: Partial<StreamCardMeta>) => {
        const meta: StreamCardMeta = {
            enabled: next.enabled ?? isEnabled,
            subHeadline: next.subHeadline ?? subHeadline,
            topCoursesText: next.topCoursesText ?? topCoursesText,
            topCoursesLink: next.topCoursesLink ?? topCoursesLink,
            popularCareersText: next.popularCareersText ?? popularCareersText,
            popularCareersLink: next.popularCareersLink ?? popularCareersLink,
        };
        updateItem({
            name: item?.name || "Engineering & Technology",
            icon: JSON.stringify(meta),
        });
    };

    return (
        <ContentSection
            id="engineering"
            title="Engineering & Technology"
            description="Streams 1"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={(enabled) => {
                setIsEnabled(enabled);
                persist({ enabled });
            }}
        >
            <CounterField
                label="Sub headline"
                value={subHeadline}
                onChange={(value) => {
                    setSubHeadline(value);
                    persist({ subHeadline: value });
                }}
                maxLength={80}
                placeholder="Enter sub headline"
            />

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
                    <FormField label="Top Courses Button" name="topCoursesText" className="space-y-1">
                        <Input
                            id="topCoursesText"
                            value={topCoursesText}
                            onChange={(e) => {
                                const value = e.target.value;
                                setTopCoursesText(value);
                                persist({ topCoursesText: value });
                            }}
                            placeholder="Enter button text"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Primary Button Link" name="topCoursesLink" className="space-y-1">
                        <Input
                            id="topCoursesLink"
                            value={topCoursesLink}
                            onChange={(e) => {
                                const value = e.target.value;
                                setTopCoursesLink(value);
                                persist({ topCoursesLink: value });
                            }}
                            placeholder="/path"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Popular Careers Button" name="popularCareersText" className="space-y-1">
                        <Input
                            id="popularCareersText"
                            value={popularCareersText}
                            onChange={(e) => {
                                const value = e.target.value;
                                setPopularCareersText(value);
                                persist({ popularCareersText: value });
                            }}
                            placeholder="Enter button text"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>

                    <FormField label="Primary Button Link" name="popularCareersLink" className="space-y-1">
                        <Input
                            id="popularCareersLink"
                            value={popularCareersLink}
                            onChange={(e) => {
                                const value = e.target.value;
                                setPopularCareersLink(value);
                                persist({ popularCareersLink: value });
                            }}
                            placeholder="/path"
                            className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                        />
                    </FormField>
                </div>
            </div>
        </ContentSection>
    );
}