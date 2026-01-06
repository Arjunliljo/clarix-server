"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import AddSidebar from "./(components)/AddSidebar";
import { useState } from "react";

export default function AddCollegePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Basic Information");
  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-start px-1">
        <div
          className="flex items-center justify-start mb-1 cursor-pointer w-8 h-8 rounded-full hover:bg-gray-100"
          onClick={() => router.back()}
        >
          <ChevronLeft className="text-black" />
        </div>

        <SectionHeading
          title="Add New College"
          description="Enter verified college information to make it discoverable across Clarix"
        />
      </div>

      <div className="flex flex-1 rounded-xl border border-black/10">
        <AddSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="flex-1 p-6 flex min-h-0">
          <div className="flex-1 border border-dashed rounded-lg flex items-center justify-center text-gray-400">
            Right section content area
          </div>
        </div>
      </div>
    </div>
  );
}
