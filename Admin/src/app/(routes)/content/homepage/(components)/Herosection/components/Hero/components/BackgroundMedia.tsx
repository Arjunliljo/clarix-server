"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { FormField } from "@/src/components/ui/FormField";
import { Select } from "@/src/components/ui/Selector";
import { UploadZone, UploadProgress } from "@/src/components/ui/FileUpload";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";
import { cn } from "@/lib/utils";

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
        <Accordion type="single" collapsible defaultValue="background" className="w-full">
            <AccordionItem value="background" className="bg-white border border-[#DEE7E4] rounded-[16px] shadow-[1px_6px_30px_0px_rgba(0,0,0,0.03)] overflow-hidden border-none px-5 py-1">
                <AccordionTrigger className="hover:no-underline py-4" showIcon={true}>
                    <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg shrink-0">
                            <ImageIcon className="w-4 h-4 text-[#10B981]" />
                        </div>
                        <div className="text-left">
                            <h2 className="text-[14px] font-semibold text-[#364440]">Background Media</h2>
                            <p className="text-[12px] text-[#868F8B] font-normal mt-0.5">
                                Choose a background image, video, or gradient
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 mr-4 ml-auto" onClick={(e) => e.stopPropagation()}>
                        <button
                            onClick={() => setIsEnabled(!isEnabled)}
                            className={cn(
                                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none",
                                isEnabled ? "bg-[#10B981]" : "bg-gray-200"
                            )}
                        >
                            <span
                                className={cn(
                                    "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform",
                                    isEnabled ? "translate-x-5" : "translate-x-0"
                                )}
                            />
                        </button>
                        <span className="text-sm font-normal text-[#868F8B]">Enabled</span>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="pb-5">
                    <div className="space-y-6 pt-1">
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
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}