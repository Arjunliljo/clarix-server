"use client";

import React, { useState } from "react";
import {
    Search,
    ChevronDown,
    MoreVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { SectionContainer } from "./SectionContainer";
import { Filter, FilterOption } from "./Filter";

export interface Column<T> {
    header: string;
    accessorKey?: keyof T;
    subKey?: keyof T;
    render?: (value: any, item: T) => React.ReactNode;
    className?: string;
    headerClassName?: string;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    searchPlaceholder?: string;
    onSearchChange?: (value: string) => void;
    filters?: React.ReactNode;
    className?: string;
}

export function DataTable<T extends { id: string | number }>({
    columns,
    data,
    searchPlaceholder = "Search",
    onSearchChange,
    filters,
    className
}: DataTableProps<T>) {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <SectionContainer noPadding className={cn("pt-8", className)}>
            <div className="flex items-start justify-between gap-6 px-8 mb-6 flex-wrap">
                <div className="relative w-full max-w-[400px] shrink-0">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        placeholder={searchPlaceholder}
                        className="pl-11 h-11 bg-[#F9FAFB] border-black/5 rounded-xl focus:bg-white transition-all shadow-none"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            onSearchChange?.(e.target.value);
                        }}
                    />
                </div>

                <div className="flex items-center gap-3 flex-wrap justify-end">
                    {filters}
                </div>
            </div>


            <div className="overflow-x-auto border-t border-gray-50">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-50 bg-gray-50/50">
                            <th className="py-5 px-8 w-12 text-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                                />
                            </th>
                            {columns.map((col, i) => (
                                <th
                                    key={i}
                                    className={cn(
                                        "py-5 px-4 text-[13px] font-bold text-gray-800 uppercase tracking-tight",
                                        col.headerClassName
                                    )}
                                >
                                    {col.header}
                                </th>
                            ))}
                            <th className="py-5 px-8 w-12 text-center"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.map((item) => (
                            <tr
                                key={item.id}
                                className="group hover:bg-gray-50/50 transition-colors"
                            >
                                <td className="py-5 px-8 text-center">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                                    />
                                </td>
                                {columns.map((col, colIndex) => (
                                    <td
                                        key={colIndex}
                                        className={cn("py-5 px-4 text-[14px] text-gray-600 font-normal", col.className)}
                                    >
                                        {col.render
                                            ? col.render(col.accessorKey ? item[col.accessorKey] : item, item)
                                            : col.subKey ? (
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-[14px] text-gray-500 leading-tight">
                                                        {col.accessorKey ? String(item[col.accessorKey]) : ""}
                                                    </span>
                                                    <span className="text-[12px] text-gray-400 font-thin leading-tight mt-0.5">
                                                        {String(item[col.subKey])}
                                                    </span>
                                                </div>
                                            )
                                                : (col.accessorKey ? String(item[col.accessorKey]) : "")}
                                    </td>
                                ))}
                                <td className="py-5 px-8 text-center">
                                    <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-all cursor-pointer">
                                        <MoreVertical className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </SectionContainer>
    );
}
