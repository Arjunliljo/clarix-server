"use client";

import { useState } from "react";
import CollegeCard from "@/components/common/Cards/collageCard";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import Pagination from "@/components/Ui/Pagination";
import FAQ from "@/app/components/common/FAQ";
import { useColleges } from "@/hooks/college/useColleges";

export default function CollegesPage() {
  const { colleges, isLoading, error } = useColleges({ limit: 4 });
  console.log("colleges", colleges)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalItems = 50;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const currentItems = colleges?.map((college) => (
    <CollegeCard key={college._id} college={college} />
  ));

  return (
    <ContentWrapper>
      <section className="space-y-3 max-w-[38rem]  md:px-0">
        <SectionHeading title="Find the Best Colleges That Match Your Goals" />
        <SectionDescription className="max-w-[35rem]">
          Explore verified colleges across India with real reviews, fees,
          placements, rankings, and admissions updates. Filter, compare, and
          find your perfect fit in seconds.
        </SectionDescription>
      </section>
      <GridWrapper colsDesktop={4} className="" >{currentItems}</GridWrapper>

      <div className="w-full flex justify-center">
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
      <FAQ />
    </ContentWrapper>
  );
}
