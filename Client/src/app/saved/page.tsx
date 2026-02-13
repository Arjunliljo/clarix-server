"use client";

import { useState } from "react";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import CollegeCard from "@/components/common/Cards/collageCard";
import CourseCardDetailed from "@/components/common/Cards/CourseCardDetailed";
import ScholarshipCardDetailed from "@/components/common/Cards/ScholarshipCardDetailed";
import ExamCardDetailed from "@/components/common/Cards/ExamCardDetailed";
import JobCard from "@/components/common/Cards/JobCard";
import {
  GraduationCapIcon,
  OpenBookIcon,
  DocIcon,
  TrophyIcon,
  SuitCaseIcon,
} from "@/components/common/Icons";
import { useRouter } from "next/navigation";
import EmptyCollege from "./components/EmptyCollege";
import EmptyCourses from "./components/EmptyCourses";
import EmptyExams from "./components/EmptyExams";
import EmptyJobs from "./components/Emptyjobs";
import EmptyScholarShip from "./components/EmptyScholarShip";

type TabType = "colleges" | "courses" | "exams" | "scholarships" | "jobs";

interface Tab {
  id: TabType;
  label: string;
  icon: React.ComponentType<{ width?: number; height?: number; fill?: string; className?: string }>;
}

const tabs: Tab[] = [
  { id: "colleges", label: "Colleges", icon: GraduationCapIcon },
  { id: "courses", label: "Courses", icon: OpenBookIcon },
  { id: "exams", label: "Exams", icon: DocIcon },
  { id: "scholarships", label: "Scholarships", icon: TrophyIcon },
  { id: "jobs", label: "Jobs", icon: SuitCaseIcon },
];

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState<TabType>("colleges");
  const router = useRouter();

  // Mock data - replace with actual saved items from Redux/API
  const savedColleges = Array.from({ length: 4 }).map((_, i) => ({
    _id: `${i + 1}`,
    name: `College ${i + 1}`,
    state: "Maharashtra",
    city: "Mumbai",
    logo: "/college-details-bg.png",
    bannerImageUrl: "/college-details-bg.png",
    annualFeesRange: "₹2L - ₹5L",
    rating: 4.5,
    ratingCount: 1200,
    courses: [
      { _id: "1", name: "Computer Science" },
      { _id: "2", name: "Engineering" },
    ],
    averageSalary: "₹8L",
    highestSalary: "₹15L",
  }));
  const savedCourses = Array.from({ length: 4 }).map((_, i) => i);
  const savedExams = Array.from({ length: 4 }).map((_, i) => i);
  const savedScholarships = Array.from({ length: 4 }).map((_, i) => i);
  const savedJobs = Array.from({ length: 4 }).map((_, i) => i);

  const getSavedItems = () => {
    switch (activeTab) {
      case "colleges":
        return savedColleges;
      case "courses":
        return savedCourses;
      case "exams":
        return savedExams;
      case "scholarships":
        return savedScholarships;
      case "jobs":
        return savedJobs;
      default:
        return [];
    }
  };

  const renderContent = () => {
    const items = getSavedItems();



    switch (activeTab) {
      case "colleges":
        return savedColleges.length > 0 ? (
          <GridWrapper colsMobile={1} colsTablet={2} colsDesktop={4}>
            {savedColleges.map((college, index) => (
              <CollegeCard key={college._id || index} college={college} />
            ))}
          </GridWrapper>
        ) : (
          <EmptyCollege />
        );

      case "courses":
        return savedCourses.length > 0 ? (
          <GridWrapper colsMobile={1} colsTablet={1} colsDesktop={2}>
            {items.map((_, index) => (
              <CourseCardDetailed
                key={index}
                onViewDetails={() => router.push(`/courses/${index + 1}`)}
                onViewColleges={() => router.push(`/courses/${index + 1}`)}
                isWishListed={true}
              />
            ))}
          </GridWrapper>
        ) : (
          <EmptyCourses />
        );

      case "exams":
        return savedExams.length > 0 ? (
          <GridWrapper colsMobile={1} colsTablet={1} colsDesktop={2}>
            {items.map((_, index) => (
              <ExamCardDetailed
                key={index}
                onViewDetails={() => router.push(`/exams/${index + 1}`)}
                onApplyNow={() => router.push(`/exams/${index + 1}`)}
                isBookmarked={true}
              />
            ))}
          </GridWrapper>
        ) : (
          <EmptyExams />
        );

      case "scholarships":
        return savedScholarships.length > 0 ? (
          <GridWrapper colsMobile={1} colsTablet={1} colsDesktop={2}>
            {items.map((_, index) => (
              <ScholarshipCardDetailed
                key={index}
                onApplyNow={() => { }}
                onCheckEligibility={() => { }}
                isBookmarked={true}
              />
            ))}
          </GridWrapper>
        ) : (
          <EmptyScholarShip />
        );

      case "jobs":
        return savedJobs.length > 0 ? (
          <GridWrapper colsMobile={1} colsTablet={1} colsDesktop={1}>
            {items.map((_, index) => (
              <JobCard
                key={index}
                title={`Software Engineer ${index + 1}`}
                company="Tech Company"
                employmentType="Full-time"
                salaryRange="₹10L - ₹20L"
                location="Mumbai, Maharashtra"
                postedTime="2 days ago"
                onViewDetails={() => router.push(`/jobs-internships/${index + 1}`)}
                onApply={() => { }}
              />
            ))}
          </GridWrapper>
        ) : (
          <EmptyJobs />
        );

      default:
        return null;
    }
  };

  return (
    <ContentWrapper>
      <section className="space-y-3 w-full flex flex-col justify-center items-center mb-6 sm:mb-8 px-4 sm:px-0">
        <SectionHeading title="Saved Items" />
        <SectionDescription className="max-w-[35rem] text-center text-sm sm:text-base">
          Everything you've bookmarked — colleges, courses, scholarships, exams, and jobs — all in one place.
        </SectionDescription>
      </section>

      {/* Tabs */}
      <div className="flex items-center justify-start w-full gap-[6px] flex-wrap sm:flex-nowrap overflow-x-auto pb-2 sm:pb-0 my-6 sm:my-8 px-4 sm:px-0 scrollbar-hide">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          const iconFill = isActive ? "#FFFFFF" : "#767E92";
          const textColor = isActive ? "text-white" : "text-[#767e92]";

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-[4px] px-[10px] sm:px-[12px] py-[6px] sm:py-[8px] rounded-[50px] border-[0.5px] transition-all shrink-0 ${isActive
                ? "bg-[#513392] border-[#dac9ff]"
                : "bg-white border-[#e2e4e8] hover:border-[#513392]/30"
                }`}
            >
              <Icon width={18} height={18} className="sm:w-5 sm:h-5" fill={iconFill} />
              <span
                className={`text-xs sm:text-sm leading-[18px] sm:leading-[20px] whitespace-nowrap ${textColor}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="w-full px-4 sm:px-0">{renderContent()}</div>
    </ContentWrapper>
  );
}
