"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import JobsList from "./components/JobsList";
import BlogsSection from "./components/BlogsSection";
import FAQ from "@/app/components/common/FAQ";
import { jobsInternshipsFaqsData } from "@/app/utilities/DummyData";

export default function JobsInternshipsPage() {
  const router = useRouter();

  // Sample job data - replace with actual data from API/database
  const allJobs = [
    {
      id: 1,
      title: "Brand Designer",
      company: "Hex",
      employmentType: "Full-time",
      salaryRange: "₹110,000 - ₹140,000",
      location: "Kochi, Kerala, India",
      postedTime: "9 hours ago",
    },
    {
      id: 2,
      title: "Software Engineer",
      company: "Google",
      employmentType: "Full-time",
      salaryRange: "₹120,000 - ₹160,000",
      location: "San Francisco, California, USA",
      postedTime: "5 hours ago",
    },
    {
      id: 3,
      title: "Data Scientist",
      company: "Facebook",
      employmentType: "Full-time",
      salaryRange: "₹130,000 - ₹150,000",
      location: "Seattle, Washington, USA",
      postedTime: "3 hours ago",
    },
    {
      id: 4,
      title: "Product Manager",
      company: "Amazon",
      employmentType: "Full-time",
      salaryRange: "₹115,000 - ₹145,000",
      location: "Austin, Texas, USA",
      postedTime: "1 hour ago",
    },
    {
      id: 5,
      title: "UX Designer",
      company: "Adobe",
      employmentType: "Full-time",
      salaryRange: "₹100,000 - ₹130,000",
      location: "New York, New York, USA",
      postedTime: "2 hours ago",
    },
    {
      id: 6,
      title: "Systems Analyst",
      company: "IBM",
      employmentType: "Full-time",
      salaryRange: "₹90,000 - ₹120,000",
      location: "Bangalore, India",
      postedTime: "6 hours ago",
    },
    {
      id: 7,
      title: "Full Stack Developer",
      company: "Microsoft",
      employmentType: "Full-time",
      salaryRange: "₹110,000 - ₹150,000",
      location: "Redmond, Washington, USA",
      postedTime: "4 hours ago",
    },
    {
      id: 8,
      title: "Network Engineer",
      company: "Cisco",
      employmentType: "Full-time",
      salaryRange: "₹95,000 - ₹125,000",
      location: "Toronto, Canada",
      postedTime: "8 hours ago",
    },
  ];

  // Sample blog data
  const blogs = [
    {
      id: 1,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 25, 2025",
      title: "How to get internships as a fresher",
    },
    {
      id: 2,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 26, 2025",
      title: "Resume tips for college students",
    },
    {
      id: 3,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 27, 2025",
      title: "Interview preparation guides",
    },
    {
      id: 4,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 28, 2025",
      title: "Best career options after graduation",
    },
  ];

  return (
    <section className="py-10 min-h-screen">
      <ContentWrapper className="flex flex-col gap-16">
        {/* Jobs List Section */}
        <JobsList
          jobs={allJobs}
          onJobClick={(jobId) => {
            router.push(`/jobs-internships/${jobId}`);
          }}
          onApply={(jobId) => {
            console.log("Apply for job:", jobId);
          }}
          onLoadMore={() => {
            console.log("Load more jobs");
            // Handle load more jobs logic here
          }}
        />

        {/* Blogs Section */}
        <BlogsSection
          blogs={blogs}
          onBlogClick={(blogId) => {
            console.log("View blog:", blogId);
          }}
        />

        {/* FAQ Section */}
        <FAQ questions={jobsInternshipsFaqsData} />
      </ContentWrapper>
    </section>
  );
}
