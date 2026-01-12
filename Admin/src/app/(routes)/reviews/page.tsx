"use client";

import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { SectionMatrix } from "@/src/components/ui/SectionMatrix";
import { MatrixData } from "./data/data";
import ReviewList from "./components/ReviewList";


export default function ReviewsPage() {
  return (
    <div className="flex flex-col gap-6 ">
      <AdminHeader />
      <SectionHeading
        title="Student Reviews"
        description="Manage reviews and ratings for colleges and courses"
      />
      <SectionMatrix items={MatrixData} />
      <ReviewList />
    </div>
  );
}