import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

export default function ReviewsPage() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Student Reviews"
        description="Manage reviews and ratings for colleges and courses"
      />
    </div>
  );
}