"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import {
  Briefcase,
  CheckCircle,
  Users,
} from "lucide-react";

const items = [
  {
    value: 1245,
    label: "Total Jobs",
    change: 12,
    color: "#1e56a0",
    icon: Briefcase,
  },
  {
    value: 3580,
    label: "Active Postings",
    change: 8,
    color: "#0dba85",
    icon: CheckCircle,
  },
  {
    value: 1115,
    label: "Total Applicants",
    change: 8,
    color: "#a01e68",
    icon: Users,
  },
  {
    value: 213,
    label: "Placements",
    change: 8,
    color: "#ffc107",
    icon: Briefcase,
  },
];

export default function JobsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <SectionHeading
        title="Jobs & Internships"
        description="Manage job postings and internship opportunities for students"
      />
      <SectionMatrix items={items} />
    </div>
  );
}
