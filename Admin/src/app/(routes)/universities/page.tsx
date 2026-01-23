"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { UniversitiesList } from "./(components)/UniversitiesList";
import { PlusIcon } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useRouter } from "next/navigation";

// Dummy matrix data
const dummyMatrix = [
    { label: "Total Universities", value: "456" },
    { label: "Affiliated Colleges", value: "2,345" },
    { label: "Total Students", value: "125K" },
    { label: "Avg. Rating", value: "4.3" },
];

export default function UniversitiesPage() {
    const router = useRouter();

    return (
        <div className="flex flex-col gap-4">
            <AdminHeader />
            <div className="flex items-center justify-between">
                <SectionHeading
                    title="Universities & Boards"
                    description="Manage universities, examination boards, and their affiliated institutions"
                />
                <Button onClick={() => router.push("/universities/add")}>
                    <PlusIcon className="w-4 h-4" />
                    Add University
                </Button>
            </div>
            <SectionMatrix items={dummyMatrix} />

            <UniversitiesList />
        </div>
    );
}
