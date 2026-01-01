"use client";

import React, { useState } from "react";
import CompareHeroSection from "./sections/CompareHeroSection";

export interface College {
  id: string;
  name: string;
  location: string;
  image: string;
  logo: string;
  type: string;
  establishedYear: string;
  naacAccreditation: string;
  nirfRank: string;
  category: string;
  popularCourses: string[];
  entranceExams: string[];
  eligibility: string;
  courseDuration: string;
  courseType: string;
  tuitionFee: string;
  hostelFee: string;
  registrationFee: string;
  examFee: string;
  estimatedTotalCost: string;
  scholarships: string[];
  avgPackage: string;
  highestPackage: string;
  topRecruiters: string[];
  placementRate: number;
  internshipOpportunities: string;
  alumniNetwork: string;
  campusSize: string;
  libraryLabs: string;
  hostelFacilities: string;
  sportsRecreation: string;
  techInfrastructure: string;
  safetySecurity: string;
  overallRating: number;
  ratingCount: number;
  facultyRating: number;
  campusLifeRating: number;
  placementRating: number;
  reviewHighlights: string[];
  admissionProcess: string;
  importantDates: string;
  counsellingMode: string;
  documentsRequired: string[];
  applicationFee: string;
  contactPhone: string;
  contactEmail: string;
}

interface CompareViewProps {
  colleges: College[];
  onRemoveCollege: (id: string) => void;
  onAddCollege: () => void;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "courses", label: "Courses & Eligibility" },
  { id: "fees", label: "Fee Structure" },
  { id: "placements", label: "Placements" },
  { id: "campus", label: "Campus & Facilities" },
  { id: "reviews", label: "Student Reviews" },
  { id: "admissions", label: "Admissions" },
];

export default function CompareView({
  colleges,
  onRemoveCollege,
  onAddCollege,
}: CompareViewProps) {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Hero Section */}
      <CompareHeroSection
        colleges={colleges}
        onRemove={onRemoveCollege}
        onAdd={onAddCollege}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}
