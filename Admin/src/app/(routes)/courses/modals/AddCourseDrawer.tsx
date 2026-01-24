"use client"

import { Accordion } from "@/src/components/ui/accordion";
import {
    Sheet,
    SheetContent,
    SheetClose,
} from "@/src/components/ui/sheet";
import { Button } from "@/src/components/ui/button";
import { X } from "lucide-react";
import Description from "../(components)/Description";
import Why from "../(components)/Why";
import Syllabus from "../(components)/Syllabus";
import Opportunities from "../(components)/Opportunities";
import BasicInfo from "../(components)/BasicInfo";

interface AddCourseDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddCourseDrawer({ isOpen, onClose }: AddCourseDrawerProps) {
    // TODO: Implement form state management (e.g., React Hook Form + Context) to aggregate data from subcomponents

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent
                hideClose={true}
                side="right"
                className="sm:max-w-[700px] p-0 border-none bg-[#F5F5F5] overflow-hidden flex flex-col font-sans"
            >
                {/* Header */}
                <div className="flex items-center justify-between py-4 px-6 bg-white border-b border-gray-100">
                    <span className="text-[20px] font-bold text-gray-900 tracking-tight">Add New Course</span>
                    <SheetClose className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-all">
                        <X className="w-5 h-5 text-gray-500" />
                    </SheetClose>
                </div>

                <div className="flex-1 overflow-y-auto p-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300">
                    <Accordion
                        type="multiple"
                        defaultValue={["basic-info", "basic", "why", "syllabus", "opportunities"]}
                        className="space-y-4"
                    >
                        <BasicInfo />
                        <Description />
                        <Why />
                        <Syllabus />
                        <Opportunities />
                    </Accordion>
                </div>

                <div className="p-4 bg-white border-t border-gray-100 flex justify-end gap-3">
                    <Button
                        variant="ghost"
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </Button>
                    <Button
                        // onClick={handleSubmit} // Re-enable when form context is ready
                        className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[120px]"
                    >
                        Save Course
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
