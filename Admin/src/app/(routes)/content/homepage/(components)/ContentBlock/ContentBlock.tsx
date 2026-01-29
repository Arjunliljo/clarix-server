"use client";

import ExploreCollege from "./components/ExploreCollege";
import StayUpdated from "./components/StayUpdated";
import StudentStories from "./components/StudentStories";
import Blogs from "./components/Blogs";
import { HomePageState } from "../../types";

interface ContentBlockProps {
    data: HomePageState;
    updateContentBlocksData: (updates: Partial<HomePageState['contentBlocks']>) => void;
}

export default function ContentBlock({ data, updateContentBlocksData }: ContentBlockProps) {
    return (
        <div className="flex flex-col gap-6">
            <ExploreCollege
                data={data?.contentBlocks || {}}
                updateData={(updates) => updateContentBlocksData({ ...data?.contentBlocks || {}, ...updates })}
            />
            <StayUpdated />
            <StudentStories />
            <Blogs />
        </div>
    )
}