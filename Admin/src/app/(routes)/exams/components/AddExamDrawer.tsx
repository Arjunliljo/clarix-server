"use client"

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose,
} from "@/src/components/ui/sheet";
import { X, ImageIcon, UploadCloud, Calendar as CalendarIcon } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Select } from "@/src/components/ui/Selector";
import { useRef, useState } from "react";
import { Button } from "@/src/components/ui/button";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import DatePickerCalendar from "../../colleges/add/(components)/Admission/(components)/DatePickerCalendar";

interface AddExamDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddExamDrawer({ open, onOpenChange }: AddExamDrawerProps) {
    const [examDate, setExamDate] = useState<Date | null>(null);
    const [registrationDate, setRegistrationDate] = useState<Date | null>(null);
    const [resultPublishDate, setResultPublishDate] = useState<Date | null>(null);
    const logoInputRef = useRef<HTMLInputElement | null>(null);
    const brochureInputRef = useRef<HTMLInputElement | null>(null);

    function handleBrochureClick() {
        brochureInputRef.current?.click();
    }

    function handleBrochureChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        console.log("Brochure selected:", file);
    }

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent hideClose={true} side="right" className="p-0 flex flex-col h-full bg-white border-none sm:max-w-[700px] gap-0">
                <SheetHeader className="p-5">
                    <div className="flex items-center justify-between border-b pb-4">
                        <div className="flex flex-col gap-1">
                            <SheetTitle className="text-xl font-semibold text-gray-800">Add New Exam</SheetTitle>
                            <p className="text-sm text-gray-500 font-medium">Create and manage verified scholarship opportunities for students</p>
                        </div>
                        <SheetClose className="hover:bg-gray-100 p-2 rounded-full transition-colors outline-none cursor-pointer">
                            <X className="w-5 h-5 text-gray-500" />
                        </SheetClose>
                    </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-8 py-4 space-y-6">
                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Exam Short Name" name="examShortName">
                                <Input placeholder="e.g., JEE Main, NEET, CAT" />
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Exam Full Name" name="examFullName">
                                <Input placeholder="e.g., Joint Entrance Examination Main, National Eligibility cum Entrance Test, Common Admission Test" />
                            </FormField>
                        </div>
                    </div>


                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Registration" name="registration">
                                <DatePickerCalendar
                                    value={registrationDate || undefined}
                                    onChange={(newDate) => setRegistrationDate(newDate)}
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            "w-full h-10 px-3 flex items-center justify-between rounded-lg border border-black/10 bg-white/70 hover:bg-white/80 transition-colors text-left font-normal cursor-pointer",
                                            !registrationDate && "text-gray-400"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <CalendarIcon className="h-4 w-4 text-gray-400 shrink-0" />
                                            <span className="truncate text-sm">
                                                {registrationDate ? format(registrationDate, "MM/dd/yyyy") : "Select a date"}
                                            </span>
                                        </div>
                                    </button>
                                </DatePickerCalendar>
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Exam Date" name="examDate">
                                <DatePickerCalendar
                                    value={examDate || undefined}
                                    onChange={(newDate) => setExamDate(newDate)}
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            "w-full h-10 px-3 flex items-center justify-between rounded-lg border border-black/10 bg-white/70 hover:bg-white/80 transition-colors text-left font-normal cursor-pointer",
                                            !examDate && "text-gray-400"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <CalendarIcon className="h-4 w-4 text-gray-400 shrink-0" />
                                            <span className="truncate text-sm">
                                                {examDate ? format(examDate, "MM/dd/yyyy") : "Select a date"}
                                            </span>
                                        </div>
                                    </button>
                                </DatePickerCalendar>
                            </FormField>
                        </div>
                    </div>


                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Results Publish" name="resultPublish">
                                <DatePickerCalendar
                                    value={resultPublishDate || undefined}
                                    onChange={(newDate) => setResultPublishDate(newDate)}
                                >
                                    <button
                                        type="button"
                                        className={cn(
                                            "w-full h-10 px-3 flex items-center justify-between rounded-lg border border-black/10 bg-white/70 hover:bg-white/80 transition-colors text-left font-normal cursor-pointer",
                                            !resultPublishDate && "text-gray-400"
                                        )}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <CalendarIcon className="h-4 w-4 text-gray-400 shrink-0" />
                                            <span className="truncate text-sm">
                                                {resultPublishDate ? format(resultPublishDate, "MM/dd/yyyy") : "Select a date"}
                                            </span>
                                        </div>
                                    </button>
                                </DatePickerCalendar>
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Qualification Required" name="qualificationRequired">
                                <Input placeholder="e.g. Joint Entrance Examination Main, National Eligibility cum Entrance Test, Common Admission Test" />
                            </FormField>
                        </div>
                    </div>
                    <div className="flex w-full gap-4">
                        <div className="w-1/2">
                            <FormField label="Colleges accepting this exam" name="countofcolleges">
                                <Input placeholder="eg:199+" />
                            </FormField>
                        </div>
                        <div className="w-1/2">
                            <FormField label="Official Website" name="website">
                                <Input placeholder="e.g: https://clarixedu.com" />
                            </FormField>
                        </div>
                    </div>


                    <FormField label="Description" name="description">
                        <Textarea placeholder="Description" rows={5} />
                    </FormField>


                    {/* Upload Brochure */}
                    <FormField label="Exam Logo" name="logo">
                        <div
                            onClick={handleBrochureClick}
                            className="rounded-lg border border-dashed border-emerald-300/60 bg-emerald-50/30 py-6 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-50"
                        >
                            <UploadCloud className="w-8 h-8 text-emerald-600 mb-2" />
                            <p className="text-sm text-gray-700 font-medium">
                                Upload Exam logo
                            </p>
                            <p className="text-xs text-gray-500">JPG, PNG up to 5MB each</p>
                        </div>
                        <input
                            ref={brochureInputRef}
                            type="file"
                            accept=".pdf,.doc,.docx,image/*"
                            className="hidden"
                            onChange={handleBrochureChange}
                        />
                    </FormField>

                </div>

                {/* Action Buttons */}
                <div className="p-3 border-t border-gray-50 flex items-center gap-3 bg-white mt-auto justify-end">
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-11">
                        Save
                    </Button>
                    <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl h-11">
                        Save as Draft
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
