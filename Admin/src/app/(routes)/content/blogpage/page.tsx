"use client";

import { useState } from "react";
import { PageHeader } from "@/src/components/common/PageHeader";
import { BlogSectionTabs } from "./(components)/BlogSectionTabs";
import Headline from "./(components)/HeroSection/(components)/Headline";
import HeroSection from "./(components)/HeroSection/HeroSection";

export default function BlogPage() {
    const [activeTab, setActiveTab] = useState("hero");

    return (
        <div>
            <PageHeader title="Blog & Articles" />

            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto pb-5">
                <BlogSectionTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                {activeTab === "hero" && <HeroSection />}
                {activeTab === "create" && (
                    <div className="text-center py-10 text-gray-400">
                        Create a Blog Form
                    </div>
                )}
            </div>
        </div>
    );
}
