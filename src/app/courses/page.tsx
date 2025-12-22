 "use client";

import { useState } from "react";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import CourseDetailsCard from "./components/CourseDetailsCard";
import GridWrapper from "@/components/Ui/GridWrapper";
import Pagination from "@/components/Ui/Pagination";
import { COURSES_LISTING_DATA } from "../utilities/DummyData";
import FAQ from "../components/common/FAQ";

const ITEMS_PER_PAGE = 4;

export default function CoursesPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 5;
  // const totalPages = Math.ceil(COURSES_LISTING_DATA.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCourses = COURSES_LISTING_DATA.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <ContentWrapper>
      <div className="flex flex-col gap-2">
        <SectionHeading
          title="Explore Courses Across Every Stream"
          className="max-w-[35rem]"
        />
        <SectionDescription className="max-w-[35rem]">
          Discover 500+ undergraduate, postgraduate, diploma and certification
          programs across Engineering, Medical, Management, Arts, Commerce, Law,
          IT, Design, Science and more.{" "}
        </SectionDescription>
      </div>

      <GridWrapper colsDesktop={2}>
        {paginatedCourses.map((course, index) => (
          <CourseDetailsCard key={`${course.title}-${index}`} {...course} />
        ))}
      </GridWrapper>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <FAQ />
    </ContentWrapper>
  );
}
