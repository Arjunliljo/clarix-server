"use client"

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/src/components/ui/sheet";
import {
    X,
    Calendar as CalendarIcon,
    ArrowLeft,
    ArrowRight,
    FileText,
    Globe
} from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Select } from "@/src/components/ui/Selector";
import { useRef, useState } from "react";
import { Button } from "@/src/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DatePickerCalendar from "../../colleges/add/(components)/Admission/(components)/DatePickerCalendar";

interface AddScholarshipDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddScholarshipDrawer({ open, onOpenChange }: AddScholarshipDrawerProps) {
    const [deadlineDate, setDeadlineDate] = useState<Date | null>(null);

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent hideClose={true} side="right" className="p-0 flex flex-col h-full bg-white border-none sm:max-w-[700px] gap-0">
                <SheetHeader className="p-5">
                    <div className="flex items-center justify-between border-b pb-4">
                        <div className="flex flex-col gap-1">
                            <SheetTitle className="text-xl font-semibold text-gray-800">Add New Scholarship</SheetTitle>
                            <p className="text-sm text-gray-500 font-medium">Create and manage verified scholarship opportunities for students</p>
                        </div>
                        <SheetClose className="hover:bg-gray-100 p-2 rounded-full transition-colors outline-none cursor-pointer">
                            <X className="w-5 h-5 text-gray-500" />
                        </SheetClose>
                    </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-8 py-4 space-y-6">
                    {/* Scholarship Name */}
                    <FormField label="Scholarship Name" name="scholarshipName">
                        <Input placeholder="Eg: Indian Institute of Technology, Bombay" />
                    </FormField>

                    {/* Scholarship Type & Funding Type */}
                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Scholarship Type" name="scholarshipType">
                                <Select
                                    value=""
                                    onValueChange={() => { }}
                                    placeholder="Select Type"
                                    options={[
                                        { label: "Merit-based", value: "merit" },
                                        { label: "Need-based", value: "need" },
                                    ]}
                                />
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Funding Type" name="fundingType">
                                <Select
                                    value=""
                                    onValueChange={() => { }}
                                    placeholder="Select Type"
                                    options={[
                                        { label: "Full Funding", value: "full" },
                                        { label: "Partial Funding", value: "partial" },
                                    ]}
                                />
                            </FormField>
                        </div>
                    </div>

                    {/* Deadline (College Type in design) & Total Funding Amount */}
                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Deadline" name="deadline">
                                <DatePickerCalendar
                                    value={deadlineDate || undefined}
                                    onChange={(newDate) => setDeadlineDate(newDate)}
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            "w-full h-10 px-3 flex items-center justify-between rounded-lg border border-black/10 bg-white/70 hover:bg-white/80 transition-colors text-left font-normal cursor-pointer",
                                            !deadlineDate && "text-gray-400"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <CalendarIcon className="h-4 w-4 text-gray-400 shrink-0" />
                                            <span className="truncate text-sm">
                                                {deadlineDate ? format(deadlineDate, "MM/dd/yyyy") : "(MM/DD/YYYY)"}
                                            </span>
                                        </div>
                                    </button>
                                </DatePickerCalendar>
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Total Funding Amount" name="amount">
                                <Input placeholder="Eg:₹50,000" />
                            </FormField>
                        </div>
                    </div>

                    {/* Description */}
                    <FormField label="Description" name="description">
                        <Textarea placeholder="eg: For UG students with 80%+ marks in 12th standard" />
                    </FormField>

                    {/* Official Website */}
                    <FormField label="Official Website" name="website">
                        <div className="relative">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input placeholder="https://clarixedu.com" className="pl-9" />
                        </div>
                    </FormField>

                </div>

                {/* Footer Actions */}
                <div className="p-3 border-t border-gray-50 flex items-center justify-end bg-white mt-auto">

                    <div className="flex items-center gap-3">
                        <Button variant="ghost" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 gap-2">
                            <FileText className="w-4 h-4" />
                            Save Draft
                        </Button>
                        <Button className="bg-[#10B981] hover:bg-[#059669] text-white gap-2 px-6">
                            Save
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}
