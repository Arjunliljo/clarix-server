"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";

export default function DashboardScreen() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Dashboard"
        description="Welcome back! Here's what's happening with Clarix Education today."
      />
      <SectionMatrix
       items={[
         {
           value: 2847,
           label: "Total Colleges",
           change: 12, // Automatically shows green with up arrow
         },
         {
           value: 3580,
           label: "Total Courses",
           change: 8, // Automatically shows green with up arrow
         },
         {
           value: 23,
           label: "Pending verification",
           change: -8, // Automatically shows red with down arrow
         },
       ]}
     />
    </div>
  );
}
