import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";

export default function ExploreColleges() {
  return (
    <section className="w-full bg-white py-16 ">
      <div className=" mx-auto ">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-50 mb-12 max-w-screen-2xl mx-auto px-12">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[600px]">
            <SectionHeading
              title="Browse Colleges Easily — Compare What Matters Most"
              className="text-[36px] lg:text-[48px] leading-[44px] lg:leading-[48px]"
            />
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[358px] flex flex-col gap-[31px]">
            <SectionDescription>
              Explore verified colleges, review fees, placements, facilities,
              and student experiences — then compare them side-by-side
              instantly.
            </SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-2 px-5 py-[10px] rounded-[30px] font-poppins text-[16px] leading-[20px] w-fit"
            >
              View All Colleges
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="#faf9f6"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
