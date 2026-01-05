import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

export default function ScholarshipsPage() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Scholarships"
        description="Manage scholarship opportunities for students"
      />
    </div>
  );
}