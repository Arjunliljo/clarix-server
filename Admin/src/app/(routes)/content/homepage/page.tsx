"use client";

import { useState } from "react";
import { HeroSectionHeaders } from "./(components)/Hero/components/HeroSectionTabs";
import Hero from "./(components)/Hero/Hero";
import Streams from "./(components)/streams/Streams";
import ContentBlock from "./(components)/ContentBlock/ContentBlock";
import CareerHub from "./(components)/CareerHub/CareerHub";
import FAQ from "./(components)/FAQ/FAQ";
import { HomePageHeader } from "./(components)/common/HomePageHeader";




export default function HomePage() {
    const [activeTab, setActiveTab] = useState("hero");
    return (
        <div>
            <HomePageHeader />
            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto pb-5">
                <HeroSectionHeaders
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
                {activeTab === "hero" && <Hero />}
                {activeTab === "streams" && <Streams />}
                {activeTab === "blocks" && <ContentBlock />}
                {activeTab === "career" && <CareerHub />}
                {activeTab === "faq" && <FAQ />}
            </div>
        </div>
    );
}