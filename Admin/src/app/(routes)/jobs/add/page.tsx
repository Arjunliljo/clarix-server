"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import JobSidebar from "./(components)/common/JobSidebar";
import JobFormFooter from "./(components)/common/JobFormFooter";
import { tabs } from "./data/data";
import JobDetails from "./(components)/JobDetails/JobDetails";
import About from "./(components)/About/About";
import QA from "./(components)/Q&A/QA";

export default function AddJobPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("Job details");

    const currentTabIndex = tabs.indexOf(activeTab);
    const isFirstTab = currentTabIndex === 0;
    const isLastTab = currentTabIndex === tabs.length - 1;

    const handleNext = () => {
        if (!isLastTab) {
            setActiveTab(tabs[currentTabIndex + 1]);
        } else {
            console.log("Form submitted!");
        }
    };

    const handleBack = () => {
        if (!isFirstTab) {
            setActiveTab(tabs[currentTabIndex - 1]);
        }
    };

    return (
        <div className="flex flex-col h-full gap-6 ">
            <div className="flex items-start px-1">
                <div
                    className="flex items-center justify-start mb-1 cursor-pointer w-8 h-8 rounded-full hover:bg-gray-100"
                    onClick={() => router.back()}
                >
                    <ChevronLeft className="text-black" />
                </div>

                <SectionHeading
                    title="Add New Job"
                    description="Post a new job opportunity for students"
                />
            </div>

            <div className="flex flex-1 rounded-xl border border-black/10 bg-white overflow-hidden">
                <JobSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="flex-1 p-6 overflow-y-auto">
                        {activeTab === "Job details" && <JobDetails />}
                        {activeTab === "About" && <About />}
                        {activeTab === "Q&A" && <QA />}
                    </div>

                    <div className="sticky bottom-0 border-t border-black/10 px-6 bg-white shrink-0">
                        <JobFormFooter
                            onBack={handleBack}
                            onNext={handleNext}
                            isFirstTab={isFirstTab}
                            isLastTab={isLastTab}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}