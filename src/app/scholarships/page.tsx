"use client";

import { useState } from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import ScholarshipsList from "./components/ScholarshipsList";
import HowScholarshipsWork from "./components/HowScholarshipsWork";
import StudentReviews from "@/app/components/common/StudentReviews";
import FAQ from "@/app/components/common/FAQ";
import { scholarshipsFaqsData } from "@/app/utilities/DummyData";

export default function ScholarshipsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 9;

  // Sample scholarship data - replace with actual data from API/database
  const allScholarships = [
    {
      id: 1,
      title: "National Scholarship Portal Merit Scholarship",
      badges: ["Merit", "Central Govt"],
      status: "urgent" as const,
      daysLeft: 17,
      amount: "₹ Up to 50,000 / year",
      eligibility: "For UG students with 80%+ marks in 12th standard",
      deadline: "March 31, 2025",
    },
    {
      id: 2,
      title: "Pragati Scholarship for Girls",
      badges: ["Women", "Need-Based"],
      status: "urgent" as const,
      daysLeft: 17,
      amount: "₹ Up to 50,000 / year",
      eligibility: "For UG students with 80%+ marks in 12th standard",
      deadline: "March 31, 2025",
    },
    {
      id: 3,
      title: "Post-Matric Scholarship for SC Students",
      badges: ["Central Govt", "Need-Based"],
      status: "urgent" as const,
      daysLeft: 17,
      amount: "₹ Up to 50,000 / year",
      eligibility: "For UG students with 80%+ marks in 12th standard",
      deadline: "March 31, 2025",
    },
    {
      id: 4,
      title: "INSPIRE Scholarship",
      badges: ["Merit", "State Govt"],
      status: "urgent" as const,
      daysLeft: 17,
      amount: "₹ Up to 30,000 / year",
      eligibility: "For UG students with outstanding sports achievements",
      deadline: "February 15, 2025",
    },
    {
      id: 5,
      title: "Vidyasiri Scholarship",
      badges: ["Need-Based", "State Govt"],
      status: "normal" as const,
      daysLeft: 120,
      amount: "₹ Up to 40,000 / year",
      eligibility: "For UG students pursuing arts with financial need",
      deadline: "May 10, 2025",
    },
    {
      id: 6,
      title: "Tata Trusts Education Grant",
      badges: ["Merit", "Central Govt"],
      status: "normal" as const,
      daysLeft: 120,
      amount: "₹ Up to 60,000 / year",
      eligibility: "For UG students excelling in science subjects",
      deadline: "July 30, 2025",
    },
    {
      id: 7,
      title: "National Scholarship Portal Technology Scholarship",
      badges: ["Merit", "Central Govt"],
      status: "normal" as const,
      daysLeft: 120,
      amount: "₹ Up to 70,000 / year",
      eligibility: "For UG students pursuing technology with 85%+ marks",
      deadline: "April 15, 2025",
    },
    {
      id: 8,
      title: "National Scholarship Portal Humanities Scholarship",
      badges: ["Need-Based", "State Govt"],
      status: "normal" as const,
      daysLeft: 120,
      amount: "₹ Up to 35,000 / year",
      eligibility: "For UG students studying humanities with financial need",
      deadline: "June 20, 2025",
    },
    {
      id: 9,
      title: "National Scholarship Portal Business Scholarship",
      badges: ["Merit", "Central Govt"],
      status: "normal" as const,
      daysLeft: 120,
      amount: "₹ Up to 55,000 / year",
      eligibility: "For UG students pursuing business with 80%+ marks",
      deadline: "May 25, 2025",
    },
    {
      id: 10,
      title: "Minority Scholarship",
      badges: ["Minority", "Central Govt"],
      status: "urgent" as const,
      daysLeft: 25,
      amount: "₹ Up to 45,000 / year",
      eligibility: "For UG students from minority communities",
      deadline: "April 5, 2025",
    },
    {
      id: 11,
      title: "Sports Excellence Scholarship",
      badges: ["Merit", "State Govt"],
      status: "normal" as const,
      daysLeft: 90,
      amount: "₹ Up to 75,000 / year",
      eligibility:
        "For UG students with national/international sports achievements",
      deadline: "June 1, 2025",
    },
    {
      id: 12,
      title: "Rural Development Scholarship",
      badges: ["Need-Based", "State Govt"],
      status: "normal" as const,
      daysLeft: 150,
      amount: "₹ Up to 30,000 / year",
      eligibility: "For UG students from rural areas with financial need",
      deadline: "August 15, 2025",
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allScholarships.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const currentScholarships = allScholarships.slice(startIndex, endIndex);

  return (
    <section className="py-10 min-h-screen">
      <div className="flex flex-col gap-10">
        <ScholarshipsList
          scholarships={currentScholarships}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onApplyNow={(scholarshipId) => {
            // Handle apply now
            console.log("Apply now for scholarship:", scholarshipId);
          }}
          onCheckEligibility={(scholarshipId) => {
            // Handle check eligibility
            console.log("Check eligibility for scholarship:", scholarshipId);
          }}
          onBookmark={(scholarshipId) => {
            // Handle bookmark
            console.log("Bookmark scholarship:", scholarshipId);
          }}
        />
        <HowScholarshipsWork />
        <StudentReviews />
        <FAQ questions={scholarshipsFaqsData} />
      </div>
    </section>
  );
}
