"use client";

import React, { useState } from "react";
import { Search, Plus } from "lucide-react";
import { ContentSection } from "@/src/components/ui/ContentSection";

export default function SearchBar() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [filters, setFilters] = useState(["College Rankings", "Student Life"]);

    return (
        <ContentSection
            id="search-bar-filters"
            title="Search Bar Filters"
            description="Apply filters for precise searches"
            icon={<Search className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="flex flex-wrap gap-3">
                {filters.map((filter, index) => (
                    <div
                        key={index}
                        className="px-4 py-3.5 bg-[rgba(127,151,136,0.02)] border-[0.5px] border-[rgba(170,196,188,0.5)] border-solid rounded-[8px] text-[12px] font-normal text-[#364440] min-w-[260px] text-left"
                    >
                        {filter}
                    </div>
                ))}

                <button
                    className="flex items-center justify-center gap-2 px-10 py-3 bg-[rgba(127,151,136,0.02)] border-[0.5px] border-dashed border-[rgba(170,196,188,0.5)] rounded-[8px] text-[12px] font-medium text-[#364440] min-w-[140px] hover:bg-gray-50 transition-colors"
                >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                </button>
            </div>

        </ContentSection>
    );
}
