"use client"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";
import {
    Sheet,
    SheetContent,
    SheetClose,
} from "@/src/components/ui/sheet";
import { Button } from "@/src/components/ui/button";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select as CustomSelect } from "@/src/components/ui/Selector";
import { X, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { useAddCourse } from "@/src/servicesHooks/courseHooks/useAddCourse";
import ModalSection from "../components/ModalSections";
import BasicInfo from "../components/BasicInfo";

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
    const [values, setValues] = useState({
        stream: "",
        programType: "",
        courseName: "",
        duration: "",
        courseFees: "",
        intakeCapacity: "",
        eligibility: "",
    });
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const { addCourse, isPending } = useAddCourse();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = () => {
        const formData = new FormData();
        Object.entries(values).forEach(([key, value]) => {
            formData.append(key, value);
        });
        if (image) {
            formData.append("image", image);
        }
        console.log(formData, "formData inside the drawer");

        addCourse(formData, {
            onSuccess: () => {
                onClose();
            },
            onError: (error) => {
                console.error("Failed to add course", error);
            }
        });
    };

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent
                hideClose={true}
                side="right"
                className="sm:max-w-[700px] p-0 border-none bg-white overflow-hidden flex flex-col font-sans"
            >
                {/* Header */}
                <div className="flex items-center justify-between py-4 px-6 bg-white border-b border-gray-100">
                    <span className="text-[20px] font-bold text-gray-900 tracking-tight">Add New Course</span>
                    <SheetClose className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-all">
                        <X className="w-5 h-5 text-gray-500" />
                    </SheetClose>
                </div>


                <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-hide">
                    <Accordion type="multiple" defaultValue={["basic", "specs", "fees", "media"]} className="space-y-4">

                        {/* Basic Details Section */}
                        <BasicInfo />

                        {/* Specifications Section */}
                        <AccordionItem value="specs" className="bg-white rounded-2xl border border-gray-100 px-1 shadow-sm overflow-hidden">
                            <AccordionTrigger className="hover:no-underline px-4 py-3 text-base font-semibold text-gray-800">
                                Course Specifications
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-5 pt-1">
                                <div className="grid grid-cols-2 gap-5">
                                    <FormField label="Duration" name="duration" className="space-y-2">
                                        <Input
                                            name="duration"
                                            value={values.duration}
                                            onChange={handleChange}
                                            placeholder="e.g., 4 years"
                                            className="h-11 bg-gray-50/50 border-gray-200"
                                        />
                                    </FormField>
                                    <FormField label="Intake Capacity" name="intakeCapacity" className="space-y-2">
                                        <Input
                                            name="intakeCapacity"
                                            value={values.intakeCapacity}
                                            onChange={handleChange}
                                            placeholder="e.g., 60 seats"
                                            className="h-11 bg-gray-50/50 border-gray-200"
                                        />
                                    </FormField>
                                </div>
                                <div className="mt-5">
                                    <FormField label="Eligibility Criteria" name="eligibility" className="space-y-2">
                                        <Input
                                            name="eligibility"
                                            value={values.eligibility}
                                            onChange={handleChange}
                                            placeholder="e.g., 10+2 with 50% aggregate"
                                            className="h-11 bg-gray-50/50 border-gray-200"
                                        />
                                    </FormField>
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Fees Section */}
                        <AccordionItem value="fees" className="bg-white rounded-2xl border border-gray-100 px-1 shadow-sm overflow-hidden">
                            <AccordionTrigger className="hover:no-underline px-4 py-3 text-base font-semibold text-gray-800">
                                Financials
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-5 pt-1">
                                <FormField label="Total Course Fees" name="courseFees" className="space-y-2">
                                    <Input
                                        name="courseFees"
                                        value={values.courseFees}
                                        onChange={handleChange}
                                        placeholder="e.g., ₹ 4,50,000"
                                        className="h-11 bg-gray-50/50 border-gray-200"
                                    />
                                </FormField>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Media Section */}
                        <AccordionItem value="media" className="bg-white rounded-2xl border border-gray-100 px-1 shadow-sm overflow-hidden">
                            <AccordionTrigger className="hover:no-underline px-4 py-3 text-base font-semibold text-gray-800">
                                Course Media
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-5 pt-1">
                                <div className="w-full h-48 border-2 border-dashed border-gray-200 rounded-[20px] bg-gray-50/50 flex flex-col items-center justify-center gap-3 group hover:border-emerald-500/30 hover:bg-emerald-50/10 transition-all cursor-pointer relative overflow-hidden">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    />
                                    {imagePreview ? (
                                        <div className="w-full h-full relative">
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <p className="text-white font-medium">Click to change</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                                <ImageIcon className="w-6 h-6 text-emerald-600" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm font-semibold text-gray-700">Upload Course Image</p>
                                                <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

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
                        onClick={handleSubmit}
                        disabled={isPending}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[120px]"
                    >
                        {isPending ? "Saving..." : "Save Course"}
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
