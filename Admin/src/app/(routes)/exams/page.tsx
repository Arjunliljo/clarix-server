"use client";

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
import { useRouter } from "next/navigation";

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
    render: (status: string) => {
      const colors = {
        Active: "bg-[#CEFFDD] text-emerald-600 ",
        Closed: "bg-[#FFCECE] text-red-600 ",
        Upcoming: "bg-[#CEE7FF] text-blue-600 ",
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

export default function ExamsPage() {
  const router = useRouter()
  return (
    <div className="flex flex-col gap-6">
      <AdminHeader />
      <div className="flex justify-between">
        <SectionHeading
          title="Entrance Exams"
          description="Manage entrance exams, eligibility criteria, and admission schedules"
        />
        <Button>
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
      />
    </div>
  );
}