"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Select } from "@/src/components/ui/Selector";
import { UploadZone, UploadProgress } from "@/src/components/ui/FileUpload";
import { ContentSection } from "@/src/components/ui/ContentSection";

export default function BackgroundMedia() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [backgroundType, setBackgroundType] = useState("image");
    const [isUploading, setIsUploading] = useState(true); // Mocking for demo
    const [uploadProgress, setUploadProgress] = useState(48);

    const backgroundTypeOptions = [
        { label: "Image", value: "image" },
        { label: "Video", value: "video" },
        { label: "Gradient", value: "gradient" },
    ];

    return (
        <ContentSection
            id="background"
            title="Background Media"
            description="Choose a background image, video, or gradient"
            icon={<ImageIcon className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <FormField label="Background Type" name="backgroundType" className="space-y-1">
                <Select
                    value={backgroundType}
                    onValueChange={setBackgroundType}
                    options={backgroundTypeOptions}
                    className="h-10 border-[#DEE7E4] focus-visible:ring-[#10B981]"
                />
            </FormField>

            <div className="space-y-3">
                <p className="text-sm font-medium text-gray-700">Upload Image</p>

                <UploadZone
                    id="background-upload"
                    accept="image/*"
                    title="Drag and drop or click to upload"
                    description="Recommended: 1920×750px, max 5MB"
                />

                {isUploading && (
                    <UploadProgress
                        progress={uploadProgress}
                        onCancel={() => setIsUploading(false)}
                    />
                )}
            </div>
        </ContentSection>
    );
}