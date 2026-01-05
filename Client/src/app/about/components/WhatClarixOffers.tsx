"use client";

import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Search Colleges & Courses",
    description:
      "Discover the perfect college and course with advanced filters and personalized recommendations.",
  },
  {
    id: 2,
    title: "Compare Instantly",
    description:
      "Side-by-side comparison of colleges, fees, placements, and more to make informed choices.",
  },
  {
    id: 3,
    title: "Verified Student Reviews",
    description:
      "Real experiences from real students to help you understand campus life and academics.",
  },
  {
    id: 4,
    title: "Exam & Scholarship Tracker",
    description:
      "Never miss important dates with our comprehensive exam calendar and scholarship alerts.",
  },
  {
    id: 5,
    title: "Jobs & Internships",
    description:
      "Connect with career opportunities tailored to your field of study and interests.",
  },
  {
    id: 6,
    title: "AI-Powered Recommendations",
    description:
      "Smart suggestions based on your profile, preferences, and career goals.",
  },
];

export default function WhatClarixOffers() {
  return (
    <section className="w-full py-16 bg-[#f6f7ff]">
      <ContentWrapper className="flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[40px] sm:text-[48px] tracking-[-0.96px]">
            What Clarix Offers
          </h2>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92] max-w-[416px]">
            Smart tools, verified data, and student-first features designed to
            simplify your education journey.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-[20px] p-[26px] h-[233px] flex flex-col gap-5 shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)]"
            >
              {/* Icon */}
              <div className="border border-[#f2f2f2] rounded-[10px] p-[5px] w-fit">
                <div className="bg-[#faf9f6] border border-[#f2f2f2] rounded-[10px] w-[55px] h-[55px] flex items-center justify-center">
                  <div className="w-[40px] h-[40px] rounded-[8px] bg-gradient-to-br from-[#513392] to-[#6a46c0]"></div>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-5 flex-1">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px]">
                  {feature.title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
