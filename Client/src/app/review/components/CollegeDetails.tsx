"use client";

import Input from "@/components/common/input";
import FormField from "@/components/common/FormField";
import { Search, Info, Upload } from "lucide-react";
import { useState } from "react";

export default function CollegeDetails() {
    const [collegeName, setCollegeName] = useState("");
    const [city, setCity] = useState("");
    const [course, setCourse] = useState("");
    const [reviewerImage, setReviewerImage] = useState<File | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setReviewerImage(e.target.files[0]);
        }
    };

    return (
        <div className="bg-white rounded-[20px] shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)] p-[30px] flex flex-col gap-[20px]">
            {/* Header */}
            <div className="flex items-center gap-[10px] px-[4px] py-[6px]">
                <Search className="w-5 h-5 text-[#162447]" />
                <h2 className="font-helvetica text-[18px] font-medium leading-[28px] tracking-[-0.36px] text-[#101828]">
                    College Details
                </h2>
            </div>

            {/* Form Fields */}
            <div className="flex flex-col gap-[20px]">
                {/* College Name */}
                <FormField
                    label={
                        <span className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.1px] text-[#162447]">
                            College Name
                        </span>
                    }
                    className="flex flex-col gap-[10px]"
                >
                    <Input
                        type="search"
                        placeholder="Search your college name"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        leftIcon={<Search className="w-4 h-4" />}
                        className="h-[44px]"
                    />
                    <div className="flex items-center gap-2 text-[#667085]">
                        <Info className="w-4 h-4" />
                        <span className="font-inter text-[12px] leading-[18px]">
                            Can't find your college? Add it manually.
                        </span>
                    </div>
                </FormField>

                {/* City and Course Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    {/* City */}
                    <FormField
                        label={
                            <span className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.1px] text-[#162447]">
                                City
                            </span>
                        }
                        className="flex flex-col gap-[10px]"
                    >
                        <Input
                            type="text"
                            placeholder="e.g., Mumbai"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="h-[44px]"
                        />
                    </FormField>

                    {/* Course */}
                    <FormField
                        label={
                            <span className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.1px] text-[#162447]">
                                Course
                            </span>
                        }
                        className="flex flex-col gap-[10px]"
                    >
                        <Input
                            type="text"
                            placeholder="e.g., Engineering"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="h-[44px]"
                        />
                    </FormField>
                </div>

                {/* Reviewer Image Upload */}
                <FormField
                    label={
                        <span className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.1px] text-[#162447]">
                            Reviewer Image
                        </span>
                    }
                    className="flex flex-col gap-[10px]"
                >
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="reviewer-image"
                        />
                        <label
                            htmlFor="reviewer-image"
                            className="flex items-center justify-center gap-2 w-full md:w-[300px] h-[44px] border-[1.5px] border-dashed border-[#d0d5dd] rounded-[12px] cursor-pointer hover:border-[#513392] transition-colors"
                        >
                            <Upload className="w-4 h-4 text-[#667085]" />
                            <span className="font-inter font-medium text-[14px] leading-[20px] text-[#344054]">
                                {reviewerImage ? reviewerImage.name : "Upload Image"}
                            </span>
                        </label>
                    </div>
                </FormField>
            </div>
        </div>
    );
}