"use client"

import {
    Sheet,
    SheetContent,
    SheetClose,
} from "@/src/components/ui/sheet";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select as CustomSelect } from "@/src/components/ui/Selector";
import { X, Image as ImageIcon, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AddCourseDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const STREAM_OPTIONS = [
    { label: "Engineering", value: "engineering" },
    { label: "Management", value: "management" },
    { label: "Medical", value: "medical" },
];

const PROGRAM_TYPE_OPTIONS = [
    { label: "Full Time", value: "full-time" },
    { label: "Part Time", value: "part-time" },
    { label: "Online", value: "online" },
];

export default function AddCourseDrawer({ isOpen, onClose }: AddCourseDrawerProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [stream, setStream] = useState("");
    const [programType, setProgramType] = useState("");

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent
                side="right"
                className="sm:max-w-[700px] p-0 border-none bg-white rounded-l-[32px] overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100/80">
                    <span className="text-[18px] font-bold text-gray-800">Course 1</span>
                    <SheetClose className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </SheetClose>
                </div>

                <div className="flex-1 overflow-y-auto p-8 pt-6">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                        {/* Stream */}
                        <FormField label="Stream" name="stream" className="space-y-2.5">
                            <CustomSelect
                                value={stream}
                                onValueChange={setStream}
                                options={STREAM_OPTIONS}
                                placeholder="Select Stream"
                            />
                        </FormField>

                        {/* Course Name */}
                        <FormField label="Course Name" name="courseName" className="space-y-2.5">
                            <Input
                                type="text"
                                id="courseName"
                                placeholder="e.g., B.Tech Computer Science"
                            />
                        </FormField>

                        {/* Program Type */}
                        <FormField label="Program Type" name="programType" className="space-y-2.5">
                            <CustomSelect
                                value={programType}
                                onValueChange={setProgramType}
                                options={PROGRAM_TYPE_OPTIONS}
                                placeholder="Select Type"
                            />
                        </FormField>

                        {/* Duration */}
                        <FormField label="Duration" name="duration1" className="space-y-2.5">
                            <Input
                                type="text"
                                id="duration1"
                                placeholder="e.g., 4 years"
                            />
                        </FormField>



                        {/* Course Fees */}
                        <FormField label="Course Fees" name="courseFees" className="space-y-2.5">
                            <Input
                                type="text"
                                id="courseFees"
                                placeholder="e.g., 2 LPA"
                            />
                        </FormField>

                        {/* Intake Capacity */}
                        <FormField label="Intake Capacity" name="intakeCapacity" className="space-y-2.5">
                            <Input
                                type="text"
                                id="intakeCapacity"
                                placeholder="e.g., 30 seats"
                            />
                        </FormField>

                        {/* Eligibility */}
                        <FormField label="Eligibility" name="eligibility" className="space-y-2.5">
                            <Input
                                type="text"
                                id="eligibility"
                                placeholder="e.g., M.Tech/M.Sc. in relevant field (60%)"
                            />
                        </FormField>
                    </div>

                    {/* Image Upload Area */}
                    <div className="mt-10">
                        <div className="w-full h-40 border-2 border-dashed border-gray-100 rounded-[24px] bg-gray-50/30 flex flex-col items-center justify-center gap-3 group hover:border-emerald-500/30 hover:bg-emerald-50/10 transition-all cursor-pointer">
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                                <ImageIcon className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-center">
                                <p className="text-[14px] font-bold text-gray-800">Drag & drop Course Image here</p>
                                <p className="text-[12px] text-gray-400 font-medium">Max size: 10 MB</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-6 border-t border-gray-100/80 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-3.5 rounded-xl font-bold text-[15px] shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
                    >
                        Save
                    </button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
