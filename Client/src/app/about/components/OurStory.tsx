"use client";

import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function OurStory() {
  return (
    <section className="w-full py-16">
      <ContentWrapper className="flex flex-col lg:flex-row gap-[314px] items-center">
        {/* Left: Content */}
        <div className="flex flex-col gap-[30px] flex-1 max-w-[543px]">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[40px] sm:text-[48px] tracking-[-0.96px]">
            Our Story
          </h2>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
            Clarix Education was born from a simple observation: students in
            India face overwhelming confusion when making education decisions.
            Misinformation, biased advice, and lack of transparency made the
            process stressful and uncertain. We set out to change that by
            building a platform that puts students first — one that combines
            verified data, authentic reviews, and intelligent guidance to help
            every student find their perfect path forward.
          </p>
        </div>

        {/* Right: Image */}
        <div className="h-[315px] w-full lg:w-[546px] rounded-[20px] overflow-hidden flex-shrink-0">
          <div className="w-full h-full bg-gradient-to-br from-[#513392] to-[#6a46c0] flex items-center justify-center">
            <span className="text-white text-lg">Our Story Image</span>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
