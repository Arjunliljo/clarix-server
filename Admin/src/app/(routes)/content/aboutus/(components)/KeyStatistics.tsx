"use client";

import React, { useState } from "react";
import { BarChart3 } from "lucide-react";
import { ContentSection } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";

export default function KeyStatistics() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [stats, setStats] = useState({
        stat1: "10,000",
        stat2: "50,000",
        stat3: "1M+",
        stat4: "Job listing"
    });

    const handleStatChange = (key: string, value: string) => {
        setStats(prev => ({ ...prev, [key]: value }));
    };

    return (
        <ContentSection
            id="about-key-statistics"
            title="Key Statistics"
            description="Main text that appears prominently in the who we are section"
            icon={<BarChart3 className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="grid grid-cols-2 gap-4 pt-2">
                <Input
                    type="text"
                    value={stats.stat1}
                    onChange={(e) => handleStatChange("stat1", e.target.value)}
                    className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                />
                <Input
                    type="text"
                    value={stats.stat2}
                    onChange={(e) => handleStatChange("stat2", e.target.value)}
                    className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                />
                <Input
                    type="text"
                    value={stats.stat3}
                    onChange={(e) => handleStatChange("stat3", e.target.value)}
                    className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                />
                <Input
                    type="text"
                    value={stats.stat4}
                    onChange={(e) => handleStatChange("stat4", e.target.value)}
                    className="h-[48px] bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981]"
                />
            </div>
        </ContentSection>
    );
}

interface StatsStates {
    stat1: string;
    stat2: string;
    stat3: string;
    stat4: string;
}

