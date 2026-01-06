"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import {
  Award,
  FileText,
  Users,
  IndianRupee,
} from "lucide-react";

const items = [
  {
    value: 245,
    label: "Total Scholarships",
    change: 12,
    color: "#0dba85",
    icon: Award,
  },
  {
    value: 3580,
    label: "Active",
    change: 8,
    color: "#1e56a0",
    icon: FileText,
  },
  {
    value: 23,
    label: "Total Awarded",
    change: 8,
    color: "#a01e68",
    icon: Users,
  },
  {
    value: "₹12.5Cr",
    label: "Total Value",
    change: 8,
    color: "#ffc107",
    icon: IndianRupee,
  },
];

export default function ScholarshipsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <SectionHeading
        title="Scholarships"
        description="Manage scholarship opportunities for students"
      />
      <SectionMatrix items={items} />
    </div>
  );
}