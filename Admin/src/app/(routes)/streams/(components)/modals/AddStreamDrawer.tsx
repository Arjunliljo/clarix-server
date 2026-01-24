"use client"

import {
    Sheet,
    SheetContent,
    SheetClose,
} from "@/src/components/ui/sheet";
import { Button } from "@/src/components/ui/button";
import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { X, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/src/components/ui/switch";

interface AddStreamDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddStreamDrawer({ isOpen, onClose }: AddStreamDrawerProps) {
    const [enabled, setEnabled] = useState(true);
    const [streamImage, setStreamImage] = useState<string | null>(null);

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent
                hideClose={true}
                side="right"
                className="sm:max-w-[700px] p-0 border-none bg-white overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="flex items-center justify-between py-2 px-4 border-b border-gray-100/80">
                    <span className="text-[18px] font-bold text-gray-800">Add New Stream</span>
                    <SheetClose className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </SheetClose>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-2">
                    <div className="grid grid-cols-1 gap-y-7">

                        {/* Stream Title */}
                        <FormField label="Stream Title" name="title" className="space-y-2.5">
                            <Input
                                type="text"
                                placeholder="e.g., Engineering & Technology"
                            />
                        </FormField>

                        {/* Subheadline */}
                        <FormField label="Subheadline" name="subheadline" className="space-y-2.5">
                            <Input
                                type="text"
                                placeholder="e.g., Build solutions, innovate, and shape the future of tech."
                            />
                        </FormField>

                        {/* Enabled Toggle */}
                        <FormField label="Status" name="enabled" className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                            <div className="space-y-0.5">
                                <label className="text-base font-medium">Enabled</label>
                                <p className="text-sm text-muted-foreground">
                                    Activate or deactivate this stream.
                                </p>
                            </div>
                            <Switch
                                checked={enabled}
                                onCheckedChange={setEnabled}
                            />
                        </FormField>

                        {/* Call To Action Buttons Section */}
                        <div className="space-y-4 pt-4 border-t border-gray-100/80">
                            <h3 className="text-sm font-semibold text-gray-900">Call to Action Buttons</h3>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                                {/* Top Courses Button */}
                                <FormField label="Top Courses Button Text" name="topCoursesButton" className="space-y-2.5">
                                    <Input placeholder="e.g., B.Tech, CSE, AI & DS" />
                                </FormField>
                                <FormField label="Top Courses Link" name="topCoursesLink" className="space-y-2.5">
                                    <Input placeholder="e.g., /courses/engineering" />
                                </FormField>

                                {/* Popular Careers Button */}
                                <FormField label="Popular Careers Button Text" name="popularCareersButton" className="space-y-2.5">
                                    <Input placeholder="e.g., Software Engineer, Data Analyst" />
                                </FormField>
                                <FormField label="Popular Careers Link" name="popularCareersLink" className="space-y-2.5">
                                    <Input placeholder="e.g., /careers/engineering" />
                                </FormField>
                            </div>
                        </div>

                    </div>

                    {/* Image Upload Area */}
                    <div className="mt-10">
                        <div className="w-full h-40 border-2 border-dashed border-gray-100 rounded-[24px] bg-gray-50/30 flex flex-col items-center justify-center gap-3 group hover:border-emerald-500/30 hover:bg-emerald-50/10 transition-all cursor-pointer relative">
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) setStreamImage(file.name);
                                }}
                            />
                            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                                <ImageIcon className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-center">
                                <p className="text-[14px] font-bold text-gray-800">
                                    {streamImage ? streamImage : "Drag & drop Stream Image here"}
                                </p>
                                <p className="text-[12px] text-gray-400 font-medium">Max size: 5 MB</p>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="p-3 border-t border-gray-100/80 flex justify-end">
                    <Button
                        onClick={onClose}
                    >
                        Save Stream
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
