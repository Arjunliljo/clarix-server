"use client";

import { useState } from "react";

interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

function Switch({ checked, onCheckedChange }: SwitchProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            style={{
                width: "42px",
                height: "22px",
                borderRadius: "999px",
                backgroundColor: checked ? "#22C55E" : "#CBD5E1",
                border: "1px solid #94A3B8",
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                padding: "2px",
            }}
        >
            <span
                style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    background: "white",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    transform: checked ? "translateX(20px)" : "translateX(0)",
                    transition: "transform 0.2s ease",
                }}
            />
        </button>
    );
}

export default function DataAndPrivacy() {
    const [settings, setSettings] = useState({
        autoArchive: true,
        gdprMode: true,
    });

    return (
        <div className="w-full rounded-[12px] border border-[#B7D7CF] bg-white flex flex-col gap-3">
            {/* Header */}
            <div className="px-6 pt-4 pb-2">
                <h2 className="text-[15px] font-medium text-black">
                    Data & Privacy
                </h2>
                <p className="text-[14px] text-[#717182] mt-1">
                    Manage data retention and privacy settings
                </p>
            </div>

            {/* Content */}
            <div className="px-6 pb-5 flex flex-col gap-3">
                {/* Row 1 */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[14px] font-medium text-black">
                            Auto-archive old applications
                        </p>
                        <p className="text-[14px] text-[#717182]">
                            Archive applications older than 12 months
                        </p>
                    </div>

                    <Switch
                        checked={settings.autoArchive}
                        onCheckedChange={(val) =>
                            setSettings({ ...settings, autoArchive: val })
                        }
                    />
                </div>

                {/* Row 2 */}
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[14px] font-medium text-black">
                            GDPR Compliance Mode
                        </p>
                        <p className="text-[14px] text-[#717182] mt-1">
                            Enable additional data protection measures
                        </p>
                    </div>

                    <Switch
                        checked={settings.gdprMode}
                        onCheckedChange={(val) =>
                            setSettings({ ...settings, gdprMode: val })
                        }
                    />
                </div>
            </div>
        </div>
    );
}
