import { AdminHeader } from "@/src/components/common/AdminHeader";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

export default function JobsPage() {
  return (
    <div>
      <AdminHeader />
      <SectionHeading
        title="Jobs & Internships"
        description="Manage job postings and internship opportunities for students"
      />
    </div>
  );
}
