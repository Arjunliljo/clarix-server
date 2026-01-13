"use client";

import { useState } from "react";
import { HomePageHeader } from "./(components)/common/HomePageHeader";
import { HomePageTabs } from "./(components)/common/HomePageTabs";
import HeroSection from "./(components)/Herosection/HeroSection";

export default function HomePage() {
    const [activeTab, setActiveTab] = useState("hero");

    return (
        <div className="flex flex-col min-h-screen">
            <HomePageHeader />

            <div className="px-6 mx-auto max-w-[70vw]">
                <HomePageTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                <div className="mt-4 ">
                    {activeTab === "hero" && (<HeroSection />)}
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
