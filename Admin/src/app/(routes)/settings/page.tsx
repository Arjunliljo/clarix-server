"use client";

import { useState } from "react";
import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SettingsTabs } from "./(components)/SettingsTabs";
import General from "./(components)/General/General";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("general");

    return (
        <div className="flex flex-col gap-4">
            <AdminHeader />
            <SectionHeading
                title="Settings"
                description="Configure platform settings and preferences"
            />
            <div className="py-4">
                <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />
            </div>

            <div className="mt-4">
                {activeTab === "general" && (
                    <General />
                )}
                {activeTab === "notifications" && (
                    <div className="text-[#364440]">Notifications Settings Content</div>
                )}
            </div>
        </div>
    );
}