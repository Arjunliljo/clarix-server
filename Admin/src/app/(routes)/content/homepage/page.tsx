"use client";

import { useState } from "react";
import { HomePageHeader } from "./(components)/HomePageHeader";
import { HomePageTabs } from "./(components)/HomePageTabs";

export default function HomePage() {
    const [activeTab, setActiveTab] = useState("hero");

    return (
        <div className="flex flex-col min-h-screen bg-[#FDFDFD]">
            <HomePageHeader />

            <div className="px-6 max-w-[1600px] mx-auto w-full">
                <HomePageTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                <div className="mt-4">
                    {activeTab === "hero" && (
                        <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                            <p className="text-gray-400">Hero Section Editor Placeholder</p>
                        </div>
                    )}
                    {activeTab === "streams" && (
                        <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                            <p className="text-gray-400">Streams Section Editor Placeholder</p>
                        </div>
                    )}
                    {activeTab === "blocks" && (
                        <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                            <p className="text-gray-400">Content Blocks Section Editor Placeholder</p>
                        </div>
                    )}
                    {activeTab === "career" && (
                        <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                            <p className="text-gray-400">Career Hub Section Editor Placeholder</p>
                        </div>
                    )}
                    {activeTab === "faq" && (
                        <div className="flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-200 rounded-2xl">
                            <p className="text-gray-400">FAQ Section Editor Placeholder</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
