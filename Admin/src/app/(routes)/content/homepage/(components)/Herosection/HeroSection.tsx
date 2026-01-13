import { useState } from "react";
import Hero from "./components/Hero/Hero";
import { HeroSectionHeaders } from "./components/Hero/components/HeroSectionTabs";
import Streams from "./components/streams/Streams";
import ContentBlock from "./components/ContentBlock/ContentBlock";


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
    );
}