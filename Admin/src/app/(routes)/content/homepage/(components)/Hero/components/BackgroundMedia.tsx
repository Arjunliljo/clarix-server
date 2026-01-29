"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Select } from "@/src/components/ui/Selector";
import { UploadZone, UploadProgress } from "@/src/components/ui/FileUpload";
import { ContentSection } from "@/src/components/ui/ContentSection";

interface BackgroundMediaProps {
    data: {
        isEnabled: boolean;
        backgroundType: string;
        backgroundFile: File | null;
    };
    updateData: (updates: Partial<BackgroundMediaProps['data']>) => void;
}

export default function BackgroundMedia({ data, updateData }: BackgroundMediaProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const backgroundTypeOptions = [
        { label: "Image", value: "image" },
        { label: "Video", value: "video" },
        { label: "Gradient", value: "gradient" },
    ];

    const handleFileChange = (file: File) => {
        updateData({ backgroundFile: file });
        // Simulate upload progress (you can replace this with actual upload logic)
        setIsUploading(true);
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    return (
        <ContentSection
            id="background"
            title="Background Media"
            description="Choose a background image, video, or gradient"
            icon={<ImageIcon className="w-4 h-4 text-[#10B981]" />}
            isEnabled={data.isEnabled}
            onToggle={(enabled) => updateData({ isEnabled: enabled })}
        >
            <FormField label="Background Type" name="backgroundType" className="space-y-1">
                <Select
                    value={data.backgroundType}
                    onValueChange={(value) => updateData({ backgroundType: value })}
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
                    onFileSelect={handleFileChange}
                    file={data.backgroundFile}
                    onClear={() => updateData({ backgroundFile: null })}
                />

                {isUploading && (
                    <UploadProgress
                        progress={uploadProgress}
                        onCancel={() => {
                            setIsUploading(false);
                            updateData({ backgroundFile: null });
                        }}
                    />
                )}

                {data.backgroundFile && !isUploading && (
                    <p className="text-sm text-gray-600">
                        Selected: {data.backgroundFile.name}
                    </p>
                )}
            </div>
        </ContentSection>
    );
}