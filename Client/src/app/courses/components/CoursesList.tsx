"use client";

import { useRef } from "react";
import CourseCardDetailed from "@/components/common/Cards/CourseCardDetailed";
import Pagination from "@/components/Ui/Pagination";
import { useCmsCoursesPage } from "@/hooks/cms/useCmsCoursesPage";

interface Course {
  id: string; // Changed from number to string to match API _id
  title: string;
  stream: string;
  type: string;
  entranceExams: string[];
  topSpecialisations: string[];
  topColleges: string[];
  collegeCount: number;
}

interface CoursesListProps {
  courses: Course[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onViewDetails?: (courseId: string) => void;
  onViewColleges?: (courseId: string) => void;
  onBookmark?: (courseId: string) => void;
}

export default function CoursesList({
  courses,
  currentPage,
  totalPages,
  onPageChange,
  onViewDetails,
  onViewColleges,
  onBookmark,
}: CoursesListProps) {
  const coursesGridRef = useRef<HTMLDivElement>(null);
  const { heroSection } = useCmsCoursesPage();

  const handlePageChange = (page: number) => {
    onPageChange(page);
    // Scroll to the courses grid section
    coursesGridRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  console.log(courses, "4354354fesrfd");

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col gap-[12px] md:gap-[30px] items-start">
        {heroSection?.enabled !== false && (
          <>
            <h1 className="font-helvetica font-medium leading-[32px] md:leading-[48px] text-[#162447] text-[22px] md:text-[48px] tracking-[-0.48px] md:tracking-[-0.96px] max-w-[501px]">
              {heroSection?.primaryHeadline}
            </h1>
            <div className="font-poppins leading-5 text-[#767e92] text-[12px] md:text-[16px] max-w-[763px]">
              <p className="mb-0">
                {heroSection?.subHeadline}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Courses Grid */}
      <div
        ref={coursesGridRef}
        className="grid grid-cols-1 lg:grid-cols-2 gap-[8px] md:gap-[14px] w-full mt-4 md:mt-8"
      >
        {courses.map((course) => (
          <CourseCardDetailed
            key={course.id}
            title={course.title}
            stream={course.stream}
            type={course.type}
            entranceExams={course.entranceExams}
            topSpecialisations={course.topSpecialisations}
            topColleges={course.topColleges}
            collegeCount={course.collegeCount}
            onViewDetails={() => {
              onViewDetails?.(course.id);
            }}
            onViewColleges={() => {
              onViewColleges?.(course.id);
            }}
            onBookmark={() => {
              onBookmark?.(course.id);
            }}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center w-full">
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
}
