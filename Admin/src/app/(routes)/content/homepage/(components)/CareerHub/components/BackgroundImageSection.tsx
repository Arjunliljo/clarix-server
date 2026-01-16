"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Trash2, Layout } from "lucide-react";
import { ContentSection } from "@/src/components/ui/ContentSection";
import { FormField } from "@/src/components/ui/FormField";
import { Select } from "@/src/components/ui/Selector";
import { UploadZone } from "@/src/components/ui/FileUpload";

export default function BackgroundImageSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [selectedImage, setSelectedImage] = useState("image");

    const imageOptions = [
        { label: "Image", value: "image" },
        { label: "Illustration", value: "illustration" },
    ];

    // Placeholder image from local assets
    const existingImage = "/assets/dummy/career-bg.png";

    return (
        <ContentSection
            id="background-images"
            title="Background Images"
            description="Manage background images for the Career Hub section"
            icon={<Layout className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-6">
                <FormField label="Background Images" name="background-images-select">
                    <Select
                        value={selectedImage}
                        onValueChange={setSelectedImage}
                        options={imageOptions}
                        className="border-[#DEE7E4] focus:ring-[#10B981]"
                    />
                </FormField>

                <div className="space-y-3">
                    <p className="text-sm font-semibold text-[#364440]">Upload Image</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Existing Image Card */}
                        <div className="relative group aspect-[16/10] md:aspect-auto h-[160px] rounded-2xl overflow-hidden border border-[#DEE7E4] bg-gray-50">
                            <img
                                src={existingImage}
                                alt="Background Preview"
                                className="w-full h-full object-cover grayscale"
                            />

                            <button
                                className="absolute top-2.5 right-2.5 p-2 bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#DEE7E4] hover:bg-gray-50 transition-colors"
                            >
                                <Trash2 className="w-4 h-4 text-[#EF4444]" />
                            </button>
                        </div>

                        {/* Upload Zones */}
                        <UploadZone
                            id="background-upload-1"
                            title="Drag and drop or click to upload"
                            description="JPG, PNG up to 5MB each"
                            className="h-[160px] px-4 py-8"
                        />
                        <UploadZone
                            id="background-upload-2"
                            title="Drag and drop or click to upload"
                            description="JPG, PNG up to 5MB each"
                            className="h-[160px] px-4 py-8"
                        />
                    </div>
                </div>
            </div>
        </ContentSection>
    );
}
