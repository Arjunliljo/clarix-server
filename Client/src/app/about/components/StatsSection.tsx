"use client";

import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";

interface Stat {
  id: number;
  value: string;
  label: string;
}

const stats: Stat[] = [
  {
    id: 1,
    value: "10,000+",
    label: "Colleges",
  },
  {
    id: 2,
    value: "50,000+",
    label: "Courses",
  },
  {
    id: 3,
    value: "1M+",
    label: "Student Reviews",
  },
  {
    id: 4,
    value: "12,000+",
    label: "Job Listings",
  },
];

export default function StatsSection() {
  return (
    <section className="w-full py-16">
      <ContentWrapper>
        <div className="bg-white border border-[#f2f2f2] rounded-[20px] p-[10px]">
          <div className="bg-[#f6f7ff] border border-[#f2f2f2] rounded-[14px] px-8 sm:px-[212px] py-[30px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-[190px] items-center justify-center">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="flex flex-col gap-[14px] items-center text-center"
                >
                  <p className="font-helvetica font-medium leading-[48px] text-[#767e92] text-[40px] sm:text-[48px] tracking-[-0.96px]">
                    {stat.value}
                  </p>
                  <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
