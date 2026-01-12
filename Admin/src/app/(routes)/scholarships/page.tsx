"use client";

import { useState } from "react";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { DataTable, Column } from "@/src/components/ui/DataTable";
import { Filter } from "@/src/components/ui/Filter";
import {
  Calendar as CalendarIcon,
  Eye, Pencil, Trash2, Upload, Ban, FileText, MoreVertical, CheckCircle,
  PlusIcon
} from "lucide-react";
import { ActionMenu } from "@/src/components/common/ActionMenu";
import { ScholarshipData } from "./types/type";
import { MatrixItems } from "./data/data";
import { dummyscholarshipData } from "@/src/lib/dummyData";
import { StatusBadge } from "@/src/components/common/StatusBadge";
import { Button } from "@/src/components/ui/button";
import { AddScholarshipDrawer } from "./components/AddScholarshipDrawer";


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
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <div className="flex justify-between">
        <SectionHeading
          title="Scholarships"
          description="Manage scholarship opportunities for students"
        />
        <Button onClick={() => setIsDrawerOpen(true)}>
          <PlusIcon className="w-4 h-4" />
          Add New Scholarship
        </Button>
      </div>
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
        moreOptions={
          <ActionMenu
            trigger={
              <button className="w-8 h-8 flex items-center justify-center cursor-pointer hover:bg-gray-100 rounded-full transition-colors">
                <MoreVertical className="w-4 h-4 text-[#364440]" />
              </button>
            }
            items={[
              { label: "Select", icon: CheckCircle, onClick: () => { } },
              { label: "View", icon: Eye, onClick: () => { } },
              { label: "Publish", icon: Upload, onClick: () => { } },
              { label: "UnPublish", icon: Ban, onClick: () => { } },
              { label: "Draft", icon: FileText, onClick: () => { } },
              { label: "Edit", icon: Pencil, onClick: () => { } },
              { label: "Delete", icon: Trash2, danger: true, onClick: () => { } },
            ]}
          />
        }
      />
      <AddScholarshipDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      />
    </div>
  );
}