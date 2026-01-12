"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { DataTable, Column } from "@/src/components/ui/DataTable";
import { Filter } from "@/src/components/ui/Filter";
import {
  Calendar as CalendarIcon,
} from "lucide-react";
import { ScholarshipData } from "./types/type";
import { MatrixItems } from "./data/data";
import { dummyscholarshipData } from "@/src/lib/dummyData";
import { StatusBadge } from "@/src/components/common/StatusBadge";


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
    render: (status: string) => <StatusBadge status={status} />,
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