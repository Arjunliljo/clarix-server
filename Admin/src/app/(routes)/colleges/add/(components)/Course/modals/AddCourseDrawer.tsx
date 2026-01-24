"use client"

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

        // addCourse(formData, {
        //     onSuccess: () => {
        //         onClose();
        //     },
        //     onError: (error) => {
        //         console.error("Failed to add course", error);
        //     }
        // });
    };

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent
                hideClose={true}
                side="right"
                className="sm:max-w-[700px] p-0 border-none bg-white overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="flex items-center justify-between py-2 px-4 border-b border-gray-100/80">
                    <span className="text-[18px] font-bold text-gray-800">Add New Course</span>
                    <SheetClose className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </SheetClose>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-2">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-7">
                        {/* Stream */}
                        <FormField label="Stream" name="stream" className="space-y-2.5">
                            <CustomSelect
                                value={values.stream}
                                onValueChange={(val) => handleSelectChange("stream", val)}
                                options={STREAM_OPTIONS}
                                placeholder="Select Stream"
                            />
                        </FormField>

                        {/* Course Name */}
                        <FormField label="Course Name" name="courseName" className="space-y-2.5">
                            <Input
                                type="text"
                                name="courseName"
                                value={values.courseName}
                                onChange={handleChange}
                                placeholder="e.g., B.Tech Computer Science"
                            />
                        </FormField>

                        {/* Program Type */}
                        <FormField label="Program Type" name="programType" className="space-y-2.5">
                            <CustomSelect
                                value={values.programType}
                                onValueChange={(val) => handleSelectChange("programType", val)}
                                options={PROGRAM_TYPE_OPTIONS}
                                placeholder="Select Type"
                            />
                        </FormField>

                        {/* Duration */}
                        <FormField label="Duration" name="duration" className="space-y-2.5">
                            <Input
                                type="text"
                                name="duration"
                                value={values.duration}
                                onChange={handleChange}
                                placeholder="e.g., 4 years"
                            />
                        </FormField>

                        {/* Course Fees */}
                        <FormField label="Course Fees" name="courseFees" className="space-y-2.5">
                            <Input
                                type="text"
                                name="courseFees"
                                value={values.courseFees}
                                onChange={handleChange}
                                placeholder="e.g., 2 LPA"
                            />
                        </FormField>

                        {/* Intake Capacity */}
                        <FormField label="Intake Capacity" name="intakeCapacity" className="space-y-2.5">
                            <Input
                                type="text"
                                name="intakeCapacity"
                                value={values.intakeCapacity}
                                onChange={handleChange}
                                placeholder="e.g., 30 seats"
                            />
                        </FormField>

                        {/* Eligibility */}
                        <FormField label="Eligibility" name="eligibility" className="space-y-2.5">
                            <Input
                                type="text"
                                name="eligibility"
                                value={values.eligibility}
                                onChange={handleChange}
                                placeholder="e.g., M.Tech/M.Sc. in relevant field (60%)"
                            />
                        </FormField>
                    </div>

                    {/* Image Upload Area */}
                    <div className="mt-10">
                        <div className="relative w-full h-40 border-2 border-dashed border-gray-100 rounded-[24px] bg-gray-50/30 flex flex-col items-center justify-center gap-3 group hover:border-emerald-500/30 hover:bg-emerald-50/10 transition-all cursor-pointer overflow-hidden">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <>
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                                        <ImageIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[14px] font-bold text-gray-800">Drag & drop Course Image here</p>
                                        <p className="text-[12px] text-gray-400 font-medium">Max size: 10 MB</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-3 border-t border-gray-100/80 flex justify-end">
                    <Button
                        onClick={handleSubmit}
                        disabled={isPending}
                    >
                        {isPending ? "Saving..." : "Save"}
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
