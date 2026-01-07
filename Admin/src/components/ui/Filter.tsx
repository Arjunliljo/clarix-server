"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterOption {
    label: string;
    value: string;
}

interface FilterProps {
    options: FilterOption[];
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}

export function Filter({
    options,
    defaultValue = "All Status",
    onValueChange,
    className,
}: FilterProps) {
    const [selectedLabel, setSelectedLabel] = useState(defaultValue);

    return (
        <div className={cn("relative group", className)}>
            <button className="flex items-center gap-2 bg-[#1A1A1A] text-white px-5 h-11 rounded-xl text-sm font-medium hover:bg-[#2A2A2A] transition-colors cursor-pointer shadow-sm min-w-[120px] justify-between">
                <span className="truncate">{selectedLabel}</span>
                <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
            </button>

            {options.length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 py-1">
                    {options.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => {
                                setSelectedLabel(opt.label);
                                onValueChange?.(opt.value);
                            }}
                            className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center justify-between group/item transition-colors"
                        >
                            <span className="text-gray-700 font-medium group-hover/item:text-gray-900">{opt.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
