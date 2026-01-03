"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import CoursesList from "./components/CoursesList";
import FAQ from "@/app/components/common/FAQ";
import { coursesFaqsData, coursesDummyData } from "@/app/utilities/DummyData";

export default function CoursesPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  // Use dummy data from utilities - replace with actual data from API/database
  const allCourses = coursesDummyData;

  // Calculate pagination
  const totalPages = Math.ceil(allCourses.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const currentCourses = allCourses.slice(startIndex, endIndex);

  return (
    <section className="py-10  min-h-screen">
      <ContentWrapper className="flex flex-col">
        <CoursesList
          courses={currentCourses}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onViewDetails={(courseId) => {
            router.push(`/courses/${courseId}`);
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

