"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import {
  Briefcase,
  CheckCircle,
  Users,
  Flag,
} from "lucide-react";

const items = [
  {
    value: 1245,
    label: "Total Reviews",
    change: 12,
    color: "#1e56a0",
    icon: Briefcase,
  },
  {
    value: 3580,
    label: "Pending Review",
    change: 8,
    color: "#0dba85",
    icon: CheckCircle,
  },
  {
    value: 1115,
    label: "Approved",
    change: 8,
    color: "#a01e68",
    icon: Users,
  },
  {
    value: 213,
    label: "Flagged",
    change: 8,
    color: "#ffc107",
    icon: Flag,
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-col gap-6 ">
      <AdminHeader />
      <SectionHeading
        title="Student Reviews"
        description="Manage reviews and ratings for colleges and courses"
      />
      <SectionMatrix items={items} />
    </div>
  );
}