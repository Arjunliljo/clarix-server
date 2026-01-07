"use client"

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { FormField } from "@/src/components/ui/FormField";
import { Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface AddRecruiterModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddRecruiterModal({ isOpen, onClose }: AddRecruiterModalProps) {
    const [selectedLogo, setSelectedLogo] = useState<string | null>(null);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Top Recruiters" className="sm:max-w-[750px]">
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                    <FormField label="Company Name" name="companyName" className="text-left">
                        <Input
                            placeholder="Company name"
                        />
                    </FormField>
                    <FormField label="Job Title" name="jobTitle" className="text-left">
                        <Input
                            placeholder="Job Title"
                        />
                    </FormField>

                    <FormField label="Hiring Duration" name="hiringDuration" className="text-left">
                        <Input
                            placeholder="Hiring Last (DD)"
                        />
                    </FormField>

                    <div className="relative">
                        <input
                            type="file"
                            id="logo-upload"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) setSelectedLogo(file.name);
                            }}
                        />
                        <label
                            htmlFor="logo-upload"
                            className="flex items-center gap-4 px-5 h-14 rounded-[14px] border border-dashed border-emerald-500/20 bg-emerald-50/10 hover:bg-emerald-50/30 cursor-pointer transition-all group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-[#10B981] flex items-center justify-center shrink-0 shadow-sm">
                                <ImageIcon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex flex-col min-w-0 text-left">
                                <span className="text-[13px] font-medium text-gray-600 truncate">
                                    {selectedLogo || "Drag & drop your Company Logo here"}
                                </span>
                                <span className="text-[11px] text-gray-400">Max size: 3 MB</span>
                            </div>
                        </label>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button
                        onClick={onClose}
                    >
                        Save
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
