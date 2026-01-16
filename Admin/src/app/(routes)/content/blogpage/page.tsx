"use client";

import { useState } from "react";
import { PageHeader } from "@/src/components/common/PageHeader";
import { BlogSectionTabs } from "./(components)/BlogSectionTabs";
import HeroSection from "./(components)/HeroSection/HeroSection";
import CreateBlog from "./(components)/CreateBlog/CreateBlog";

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
                {activeTab === "create" && <CreateBlog />}
            </div>
        </div>
    );
}
