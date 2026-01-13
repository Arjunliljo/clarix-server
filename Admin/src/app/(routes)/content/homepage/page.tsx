"use client";

import { useState } from "react";
import { HomePageHeader } from "./(components)/common/HomePageHeader";
import HeroSection from "./(components)/Herosection/HeroSection";

export default function HomePage() {
    const [activeTab, setActiveTab] = useState("hero");

    return (
        <div className="flex flex-col min-h-screen">
            <HomePageHeader />

            <div className="px-6 mx-auto max-w-[70vw]">


                <div className="mt-4 ">
                    {activeTab === "hero" && (<HeroSection />)}
                    
                </div>
            </div>
        </div>
    );
}
