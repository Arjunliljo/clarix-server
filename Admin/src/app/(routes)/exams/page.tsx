import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

export default function ExamsPage() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Entrance Exams"
        description="Manage entrance exams, eligibility criteria, and admission schedules"
      />
    </div>
  );
}