"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { MatixItems } from "./data/data";
import JobList from "./(components)/JobList";
import { Button } from "@/src/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function JobsPage() {
  const router = useRouter()
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <div className="flex justify-between">

        <SectionHeading
          title="Jobs & Internships"
          description="Manage job postings and internship opportunities for students"
        />
        <Button onClick={() => router.push("/jobs/add")}>
          <PlusIcon className="w-4 h-4" />
          Post New Job
        </Button>
      </div>
      <SectionMatrix items={MatixItems} />
      <JobList />

    </div>
  );
}
