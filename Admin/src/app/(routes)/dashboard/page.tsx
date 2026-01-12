"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import {
  BarChart3,
  Box,
  Target,
  Activity,
  Clock,
  Briefcase,
} from "lucide-react";
import LeftBody from "./(components)/LeftBody";
import Chart from "./(components)/Chart";
import PendingTasks from "./(components)/PendingTasks";

const items = [
  {
    value: 2847,
    label: "Total Colleges",
    change: 12,
    color: "#0dba85",
    icon: BarChart3,
  },
  {
    value: 15234,
    label: "Active Courses",
    change: 8,
    color: "#1e56a0",
    icon: Box,
  },
  {
    value: 1115,
    label: "Applications Today",
    change: 8,
    color: "#a01e68",
    icon: Target,
  },
  {
    value: 213,
    label: "Scholarships Live",
    change: 8,
    color: "#ffc107",
    icon: Activity,
  },
  {
    value: 23,
    label: "Active Students",
    change: -8,
    color: "#a01e1e",
    icon: Clock,
  },
  {
    value: 23,
    label: "Jobs Posted",
    change: -8,
    color: "#0dba85",
    icon: Briefcase,
  },
];

export default function DashboardScreen() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <SectionHeading
        title="Dashboard"
        description="Welcome back! Here's what's happening with Clarix Education today."
      />
      <SectionMatrix items={items} />
      <div className="grid grid-cols-2 gap-6 items-start">
        <LeftBody />
        <div className="flex flex-col bg-white rounded-[18px] shadow-sm ">
          <Chart />
          <PendingTasks />
        </div>
      </div>
    </div>
  );
}
