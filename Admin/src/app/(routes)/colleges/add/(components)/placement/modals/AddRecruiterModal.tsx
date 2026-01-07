"use client"

import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/input";
import { Image as ImageIcon, X } from "lucide-react";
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
                    <div className="space-y-1.5 text-left">
                        <Input
                            placeholder="Company name"
                            className="h-14 rounded-[14px] border border-black/5 bg-[#F9FAFB] px-5 placeholder:text-gray-400 focus-visible:ring-emerald-500/20 focus-visible:border-emerald-500 transition-all text-[15px]"
                        />
                    </div>
                    <div className="space-y-1.5 text-left">
                        <Input
                            placeholder="Job Title"
                            className="h-14 rounded-[14px] border border-black/5 bg-[#F9FAFB] px-5 placeholder:text-gray-400 focus-visible:ring-emerald-500/20 focus-visible:border-emerald-500 transition-all text-[15px]"
                        />
                    </div>

                    <div className="space-y-1.5 text-left">
                        <Input
                            placeholder="Hiring Last (DD)"
                            className="h-14 rounded-[14px] border border-black/5 bg-[#F9FAFB] px-5 placeholder:text-gray-400 focus-visible:ring-emerald-500/20 focus-visible:border-emerald-500 transition-all text-[15px]"
                        />
                    </div>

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
                    <button
                        onClick={onClose}
                        className="bg-[#10B981] hover:bg-[#059669] text-white px-10 py-3.5 rounded-xl font-bold text-[15px] transition-all active:scale-95 cursor-pointer shadow-sm"
                    >
                        Save
                    </button>
                </div>
            </div>
        </Modal>
    );
}
