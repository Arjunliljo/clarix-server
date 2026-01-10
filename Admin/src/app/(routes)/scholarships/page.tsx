"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { DataTable, Column } from "@/src/components/ui/DataTable";
import { Filter } from "@/src/components/ui/Filter";
import {
  Calendar as CalendarIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScholarshipData } from "./types/type";
import { MatrixItems } from "./data/data";
import { dummyscholarshipData } from "@/src/lib/dummyData";


const columns: Column<ScholarshipData>[] = [
  {
    header: "Scholarship Name",
    accessorKey: "name",
    subKey: "subTitle",
  },
  {
    header: "Type",
    accessorKey: "type",
  },
  {
    header: "Provider",
    accessorKey: "provider",
  },
  {
    header: "Amount",
    accessorKey: "amount",
  },
  {
    header: "Deadline",
    render: (_, item) => (
      <div className="flex items-center gap-2">
        <CalendarIcon className="w-4 h-4 text-gray-300" />
        {item.deadline}
      </div>
    ),
  },
  {
    header: "Applicants",
    accessorKey: "applicants",
  },
  {
    header: "Status",
    accessorKey: "status",
    render: (status: string) => {
      const colors = {
        Active: "bg-[#CEFFDD] text-emerald-600",
        Closed: "bg-[#FFCECE] text-red-600",
        Upcoming: "bg-[#CEE7FF] text-blue-600",
      };
      return (
        <span className={cn(
          "px-3 py-1 rounded-[40px] text-[12px] font-bold inline-block text-center min-w-[85px]",
          colors[status as keyof typeof colors]
        )}>
          {status}
        </span>
      );
    },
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
      <SectionMatrix items={MatrixItems} />
      <DataTable
        columns={columns}
        data={dummyscholarshipData}
        searchPlaceholder="Search scholarships..."
        filters={
          <Filter
            options={[
              { label: "All Status", value: "all" },
              { label: "Active", value: "active" },
              { label: "Closed", value: "closed" },
              { label: "Upcoming", value: "upcoming" },
            ]}
          />
        }
      />
    </div>
  );
}