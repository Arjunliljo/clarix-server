"use client";

import { useState } from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import CoursesList from "./components/CoursesList";
import FAQ from "@/app/components/common/FAQ";
import { coursesFaqsData } from "@/app/utilities/DummyData";

export default function CoursesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  // Sample course data - replace with actual data from API/database
  const allCourses = [
    {
      id: 1,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 2,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 3,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 4,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 5,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 6,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 7,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 8,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 9,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 10,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 11,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
    {
      id: 12,
      title: "B.Tech in Computer Science & Engineering",
      stream: "Engineering",
      type: "Degree (Full-Time)",
      entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
      topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
      topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
      collegeCount: 3521,
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allCourses.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const currentCourses = allCourses.slice(startIndex, endIndex);

  return (
    <section className="py-10  min-h-screen">
      <ContentWrapper className="flex flex-col gap-10">
        <CoursesList
          courses={currentCourses}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onViewDetails={(courseId) => {
            // Handle view details
            console.log("View details for course:", courseId);
          }}
          onViewColleges={(courseId) => {
            // Handle view colleges
            console.log("View colleges for course:", courseId);
          }}
          onBookmark={(courseId) => {
            // Handle bookmark
            console.log("Bookmark course:", courseId);
          }}
        />
        <FAQ questions={coursesFaqsData} />
      </ContentWrapper>
    </section>
  );
}
