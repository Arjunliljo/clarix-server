import { useState } from "react";

export default function CollegeCourseToggle() {

    const [activeTab, setActiveTab] = useState<"Colleges" | "Courses">(
        "Colleges"
    );
    return (
        <div className="bg-[#fafefc] border-[0.5px] border-[#aac4bc] border-solid rounded-[10px] p-[2px] flex gap-[4px] h-11">
            <button
                onClick={() => setActiveTab("Colleges")}
                className={`px-4 py-2 rounded-[9px] text-sm font-medium leading-4 transition-all ${activeTab === "Colleges"
                    ? "bg-[#0dba85] text-[#f0f9f4] shadow-[1px_1px_2px_0px_rgba(13,186,133,0.29)]"
                    : "bg-transparent text-[#868f8b]"
                    }`}
            >
                Colleges
            </button>
            <button
                onClick={() => setActiveTab("Courses")}
                className={`px-4 py-2 rounded-[9px] text-sm font-medium leading-4 transition-all ${activeTab === "Courses"
                    ? "bg-[#0dba85] text-[#f0f9f4] shadow-[1px_1px_2px_0px_rgba(13,186,133,0.29)]"
                    : "bg-transparent text-[#868f8b]"
                    }`}
            >
                Courses
            </button>
        </div>
    )
}