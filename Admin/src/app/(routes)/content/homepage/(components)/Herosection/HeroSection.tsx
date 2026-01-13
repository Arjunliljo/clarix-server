import { useState } from "react";
import Hero from "./components/Hero/Hero";
import { HeroSectionHeaders } from "./components/Hero/components/HeroSectionTabs";
import Streams from "./components/streams/Streams";
import ContentBlock from "./components/ContentBlock/ContentBlock";
import CareerHub from "./components/CareerHub/CareerHub";
import FAQ from "./components/FAQ/FAQ";


export default function HeroSection() {
    const [activeTab, setActiveTab] = useState("hero");
    return (
        <div className="flex flex-col gap-6">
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
    );
}