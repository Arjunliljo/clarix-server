"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import {
  FileText,
  Users,
  Calendar,
} from "lucide-react";

const items = [
  {
    value: 245,
    label: "Total Exams",
    change: 12,
    color: "#0dba85",
    icon: FileText,
  },
  {
    value: 156,
    label: "Active Exams",
    change: 8,
    color: "#1e56a0",
    icon: FileText,
  },
  {
    value: "54.1K",
    label: "Registered Students",
    change: 8,
    color: "#a01e68",
    icon: Users,
  },
  {
    value: 32,
    label: "Upcoming",
    change: 8,
    color: "#a01e1e",
    icon: Calendar,
  },
];

export default function ExamsPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <SectionHeading
        title="Entrance Exams"
        description="Manage entrance exams, eligibility criteria, and admission schedules"
      />
      <SectionMatrix items={items} />
    </div>
  );
}