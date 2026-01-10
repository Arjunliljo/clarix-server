"use client";

import React from "react";
import Image from "next/image";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function WhoWeAre() {
  return (
    <section className="w-full py-6 md:py-16">
      <ContentWrapper className="flex flex-col lg:flex-row gap-[125px] items-center">
        {/* Left: Content */}
        <div className="flex flex-col gap-[60px] flex-1">
          {/* Who We Are */}
          <div className="flex flex-col gap-[30px] max-w-[414px]">
            <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[32px] md:text-[42px] tracking-[-0.96px]">
              Who We Are
            </h2>
            <div className="font-poppins text-[14px] md:text-[16px] leading-[20px] md:leading-[24px] text-[#767e92]">
              <p className="mb-4">
                Clarix Education is a next-generation education discovery
                ecosystem built to simplify one of life's biggest decisions —
                choosing the right college and career path. We combine verified
                data, trusted reviews, AI-driven recommendations, and a seamless
                user experience to help students confidently navigate higher
                education in India.
              </p>
              <p>
                Whether it's understanding placements, comparing fees, checking
                campus facilities, finding scholarships, or preparing for
                entrance exams — Clarix gives you everything in one unified
                platform.
              </p>
            </div>
          </div>

          {/* Mobile Image */}
          <div className="relative h-[250px] md:h-[397px] w-full rounded-[20px] overflow-hidden lg:hidden">
            <Image
              src="/images/abtimg.png"
              alt="About Clarix Education"
              fill
              className="object-cover"
            />
          </div>

          {/* Mission and Vision */}
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex flex-col gap-5 flex-1">
              <h3 className="font-helvetica font-medium leading-[28px] md:leading-[32px] text-[#162447] text-[20px] md:text-[24px] tracking-[-0.48px]">
                Our Mission
              </h3>
              <p className="font-poppins text-[14px] md:text-[16px] leading-[20px] md:leading-[24px] text-[#767e92] max-w-[329px]">
                To make higher education in India transparent, accessible, and
                student-centric through verified information, real reviews, and
                smart guidance.
              </p>
            </div>
            <div className="flex flex-col gap-5 flex-1">
              <h3 className="font-helvetica font-medium leading-[28px] md:leading-[32px] text-[#162447] text-[20px] md:text-[24px] tracking-[-0.48px]">
                Our Vision
              </h3>
              <p className="font-poppins text-[14px] md:text-[16px] leading-[20px] md:leading-[24px] text-[#767e92] max-w-[296px]">
                To become India's most trusted education decision platform —
                guiding students from discovery to admissions to career success.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Image (Desktop) */}
        <div className="relative h-[397px] w-full lg:w-[606px] rounded-[20px] overflow-hidden flex-shrink-0 hidden lg:block">
          <Image
            src="/images/abtimg.png"
            alt="About Clarix Education"
            fill
            className="object-cover"
          />
        </div>
      </ContentWrapper>
    </section>
  );
}
