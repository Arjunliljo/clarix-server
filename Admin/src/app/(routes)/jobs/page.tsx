"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { MatixItems } from "./data/data";
import JobList from "./(components)/JobList";








export default function JobsPage() {


  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <SectionHeading
        title="Jobs & Internships"
        description="Manage job postings and internship opportunities for students"
      />
      <SectionMatrix items={MatixItems} />
      <JobList />

    </div>
  );
}
