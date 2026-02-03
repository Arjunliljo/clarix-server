"use client";

import Input from "@/components/common/input";
import FormField from "@/components/common/FormField";
import { Search, Info, Upload, User } from "lucide-react";
import React from "react";

interface CollegeDetailsProps {
    formData: any;
    setFormData: (data: any) => void;
}

export default function CollegeDetails({ formData, setFormData }: CollegeDetailsProps) {

    const handleChange = (field: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleChange('userAvatar', e.target.files[0]);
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

                {/* User Name */}
                <FormField
                    label={
                        <span className="font-inter font-medium text-[14px] leading-[20px] tracking-[-0.1px] text-[#162447]">
                            Your Name
                        </span>
                    }
                    className="flex flex-col gap-[10px]"
                >
                    <Input
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.userName || ''}
                        onChange={(e) => handleChange('userName', e.target.value)}
                        leftIcon={<User className="w-4 h-4" />}
                        className="h-[44px]"
                    />
                </FormField>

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
                        value={formData.collegeName || ''}
                        onChange={(e) => handleChange('collegeName', e.target.value)}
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
                            value={formData.city || ''}
                            onChange={(e) => handleChange('city', e.target.value)}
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
                            value={formData.course || ''}
                            onChange={(e) => handleChange('course', e.target.value)}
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
                                {formData.userAvatar ? formData.userAvatar.name : "Upload Image"}
                            </span>
                        </label>
                    </div>
                </FormField>
            </div>
        </div>
    );
}
