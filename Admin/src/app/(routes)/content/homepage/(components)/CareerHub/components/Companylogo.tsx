"use client";

import React, { useState } from "react";
import { Building2, Image as ImageIcon } from "lucide-react";
import { ContentSection } from "@/src/components/ui/ContentSection";
import { UploadZone } from "@/src/components/ui/FileUpload";
import { cn } from "@/lib/utils";

export default function Companylogo() {
    const [isEnabled, setIsEnabled] = useState(true);

    return (
        <ContentSection
            id="company-logo"
            title="Company Logo"
            description="Manage and display logos of top recruiting companies"
            icon={<Building2 className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((idx) => (
                    <UploadZone
                        key={idx}
                        id={`company-logo-${idx}`}
                        title="Add here"
                        description="Max size: 3 MB"
                        className="py-10 px-4"
                        icon={
                            <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-[#DCFCE7] flex items-center justify-center">
                                <ImageIcon className="w-5 h-5 text-[#10B981]" />
                            </div>
                        }
                    />
                ))}
            </div>
        </ContentSection>
    );
}
