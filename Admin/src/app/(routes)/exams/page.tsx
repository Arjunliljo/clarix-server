"use client";

import { useState } from "react";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { DataTable, Column } from "@/src/components/ui/DataTable";
import { Filter } from "@/src/components/ui/Filter";
import {
  Calendar as CalendarIcon,
  PlusIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { dummyExamTableData } from "@/src/lib/dummyData";
import { ExamData } from "./types/type";
import { filterOptions, MatixItems } from "./data/data";
import { Button } from "@/src/components/ui/button";
import { ActionMenu } from "@/src/components/common/ActionMenu";
import { Eye, Pencil, Trash2, Upload, Ban, FileText, MoreVertical } from "lucide-react";
import { useRouter } from "next/navigation";
import { StatusBadge } from "@/src/components/common/StatusBadge";
import { AddExamDrawer } from "./components/AddExamDrawer";

const columns: Column<ExamData>[] = [
  {
    header: "Exam Name",
    accessorKey: "name",
    subKey: "description",
  },
  {
    header: "Type",
    accessorKey: "type",
  },
  {
    header: "Conducted By",
    accessorKey: "conductedBy",
  },
  {
    header: "Frequency",
    accessorKey: "frequency",
  },
  {
    header: "Next Date",
    render: (_, item) => (
      <div className="flex items-center gap-2">
        <CalendarIcon className="w-4 h-4 text-gray-300" />
        {item.nextDate}
      </div>
    ),
  },
  {
    header: "Registered",
    accessorKey: "registered",
  },
  {
    header: "Status",
    accessorKey: "status",
    render: (status: string) => <StatusBadge status={status} />,
  },
];

export default function ExamsPage() {
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <div className="flex justify-between">
        <SectionHeading
          title="Entrance Exams"
          description="Manage entrance exams, eligibility criteria, and admission schedules"
        />
        <Button onClick={() => setIsDrawerOpen(true)}>
          <PlusIcon className="w-4 h-4" />
          Add Exam
        </Button>
      </div>
      <SectionMatrix items={MatixItems} />



      <DataTable
        columns={columns}
        data={dummyExamTableData}
        searchPlaceholder="Search exams..."
        filters={
          <Filter
            options={filterOptions}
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
              { label: "Publish", icon: Upload, onClick: () => { } },
              { label: "UnPublish", icon: Ban, onClick: () => { } },
              { label: "Draft", icon: FileText, onClick: () => { } },
              { label: "View", icon: Eye, onClick: () => { } },
              { label: "Edit", icon: Pencil, onClick: () => { } },
              { label: "Delete", icon: Trash2, danger: true, onClick: () => { } },
            ]}
          />
        }
      />
      <AddExamDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      />
    </div>
  );
}