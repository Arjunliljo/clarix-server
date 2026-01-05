"use client";

import { useParams, useSearchParams } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import JobDetailHero from "./components/JobDetailHero";
import AboutCompany from "./components/AboutCompany";
import AboutRole from "./components/AboutRole";
import AboutYou from "./components/AboutYou";
import JobQandA from "./components/JobQandA";
import JobDetailSidebar from "./components/JobDetailSidebar";
import RelatedJobs from "./components/RelatedJobs";

// Sample job data - in a real app, this would come from an API/database
const jobsData = [
  {
    id: 1,
    title: "Brand Designer",
    company: "Hex",
    employmentType: "Full-time",
    salaryRange: "₹110,000 - ₹140,000",
    location: "Kochi, Kerala, India",
    postedTime: "9 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "Google",
    employmentType: "Full-time",
    salaryRange: "₹120,000 - ₹160,000",
    location: "San Francisco, California, USA",
    postedTime: "5 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 3,
    title: "Data Scientist",
    company: "Facebook",
    employmentType: "Full-time",
    salaryRange: "₹130,000 - ₹150,000",
    location: "Seattle, Washington, USA",
    postedTime: "3 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 4,
    title: "Product Manager",
    company: "Amazon",
    employmentType: "Full-time",
    salaryRange: "₹115,000 - ₹145,000",
    location: "Austin, Texas, USA",
    postedTime: "1 hour ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 5,
    title: "UX Designer",
    company: "Adobe",
    employmentType: "Full-time",
    salaryRange: "₹100,000 - ₹130,000",
    location: "New York, New York, USA",
    postedTime: "2 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 6,
    title: "Systems Analyst",
    company: "IBM",
    employmentType: "Full-time",
    salaryRange: "₹90,000 - ₹120,000",
    location: "Bangalore, India",
    postedTime: "6 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 7,
    title: "Full Stack Developer",
    company: "Microsoft",
    employmentType: "Full-time",
    salaryRange: "₹110,000 - ₹150,000",
    location: "Redmond, Washington, USA",
    postedTime: "4 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
  {
    id: 8,
    title: "Network Engineer",
    company: "Cisco",
    employmentType: "Full-time",
    salaryRange: "₹95,000 - ₹125,000",
    location: "Toronto, Canada",
    postedTime: "8 hours ago",
    benefits: ["Health insurance", "Paid time off", "Stock options"],
  },
];

export default function JobDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const jobId = params?.id ? parseInt(params.id as string) : 1;
  const fromCareer = searchParams?.get("fromCareer") === "true";

  // Find job by ID or use first job as default
  const job = jobsData.find((j) => j.id === jobId) || jobsData[0];

  return (
    <div className="bg-[#fcfcfc] min-h-screen">
      <ContentWrapper className="py-10">
        <div className="flex gap-8 items-start justify-between">
          {/* Main Content */}
          <div className="flex-1 max-w-[1116px]">
            <JobDetailHero job={job} />
            <AboutCompany job={job} />
            <AboutRole job={job} />
            <AboutYou job={job} />
            <JobQandA job={job} />
          </div>

          {/* Sidebar */}
          <div className="w-[288px] flex-shrink-0 sticky top-[80px] self-start">
            <JobDetailSidebar job={job} />
          </div>
        </div>

        {/* Related Jobs - Hide when accessed from career page */}
        {!fromCareer && <RelatedJobs currentJobId={jobId} />}
      </ContentWrapper>
    </div>
  );
}
