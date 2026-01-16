"use client";

import React from "react";
import { AlignLeft, Link2, Plus, List, ListOrdered, Table as TableIcon, Image as ImageIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/src/components/ui/popover";

export default function Toolbar() {
    return (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-0.5 border-r border-[#E2E2E2] pr-2 mr-2">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded text-[#364440] transition-colors font-bold text-sm">B</button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded text-[#364440] transition-colors italic text-sm font-serif">I</button>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded text-[#364440] transition-colors underline text-sm">U</button>
            </div>
            <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-gray-100 rounded text-[#364440] transition-colors">
                    <AlignLeft className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded text-[#364440] transition-colors">
                    <Link2 className="w-4 h-4" />
                </button>

                <Popover>
                    <PopoverTrigger asChild>
                        <button className="p-2 hover:bg-gray-100 rounded text-[#364440] transition-colors">
                            <Plus className="w-4 h-4" />
                        </button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-[180px] p-1.5 bg-white border-[#DEE7E4] rounded-[7px] shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.05)] z-[60]">
                        <div className="flex flex-col gap-0.5">
                            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded transition-colors group">
                                <List className="w-4 h-4 text-[#364440]" />
                                <span className="text-[14px] text-[#364440] font-normal">Bullet List</span>
                            </button>
                            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded transition-colors group">
                                <ListOrdered className="w-4 h-4 text-[#364440]" />
                                <span className="text-[14px] text-[#364440] font-normal">Number List</span>
                            </button>
                            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded transition-colors group">
                                <TableIcon className="w-4 h-4 text-[#364440]" />
                                <span className="text-[14px] text-[#364440] font-normal">Table</span>
                            </button>
                            <button className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded transition-colors group">
                                <ImageIcon className="w-4 h-4 text-[#364440]" />
                                <span className="text-[14px] text-[#364440] font-medium">Image</span>
                            </button>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>
        </div>
    );
}
