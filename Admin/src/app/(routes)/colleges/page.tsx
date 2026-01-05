import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

export default function CollegesPage() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Institutions & Programs"
        description="Manage colleges, courses, and their relationships in one unified interface"
      />
    </div>
  );
}
