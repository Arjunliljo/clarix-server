import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
const stats = [
  {
    value: "10,000+",
    label: "Colleges",
  },
  {
    value: "50,000+",
    label: "Courses",
  },
  {
    value: "1M+",
    label: "Student Reviews",
  },
  {
    value: "12,000+",
    label: "Job Listings",
  },
];

export default function Stats() {
  return (
    <section className="w-full bg-white py-4 sm:py-16 ">
      <ContentWrapper className="bg-[#f6f7ff] border border-[#f2f2f2]/80 rounded-[14px]  px-4 py-4 lg:px-[212px] lg:py-[30px]">
        <div className="flex flex-nowrap justify-between items-center gap-y-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex-1 flex justify-center lg:justify-center"
            >
              <div className="flex flex-col gap-[10px] items-start text-center text-[#767e92]">
                <p className="font-helvetica text-[18px] leading-[24px] tracking-[-0.36px] lg:text-[28px] lg:leading-[32px] lg:tracking-[-0.56px]">
                  {stat.value}
                </p>
                <p className="font-poppins text-[11px] leading-[16px] lg:text-[15px] lg:leading-[20px] whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
