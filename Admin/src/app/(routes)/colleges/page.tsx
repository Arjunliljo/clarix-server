"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { CollegesList } from "@/src/components/ui/CollegesList";
import { BarChart3, Building, Target, Activity, Clock, PlusIcon } from "lucide-react";
import { Button } from "@/src/components/ui/button";

const items = [
  {
    value: 1245,
    label: "Total Colleges",
    change: 12,
    color: "#0dba85",
    icon: BarChart3,
  },
  {
    value: 3580,
    label: "Total Courses",
    change: 8,
    color: "#1e56a0",
    icon: Building,
  },
  {
    value: 1115,
    label: "Live",
    change: 8,
    color: "#a01e68",
    icon: Target,
  },
  {
    value: 213,
    label: "Under Review",
    change: 8,
    color: "#ffc107",
    icon: Activity,
  },
  {
    value: 23,
    label: "Pending verification",
    change: -8,
    color: "#a01e1e",
    icon: Clock,
  },
];

export default function CollegesPage() {
  return (
    <div>
      <AdminHeader />
      <div className="flex items-center justify-between">
        <SectionHeading
          title="Institutions & Programs"
          description="Manage colleges, courses, and their relationships in one unified interface"
        />
        <Button>
            <PlusIcon className="w-4 h-4" />
            Add College
        </Button>
      </div>
      <SectionMatrix items={items} />

      <CollegesList />
    </div>
  );
}
