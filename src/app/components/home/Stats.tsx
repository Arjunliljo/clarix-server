import React from "react";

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
    <section className="w-full bg-white py-16">
      <div className="bg-[#f6f7ff] border border-[#f2f2f2]/80 rounded-[14px] max-w-screen-2xl mx-auto px-8 py-10 lg:px-[212px] lg:py-[30px]">
        <div className="flex flex-wrap justify-between items-center gap-y-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex-1 min-w-[140px] flex justify-center lg:justify-center"
            >
              <div className="flex flex-col gap-[10px] items-start text-center text-[#767e92]">
                <p className="font-helvetica text-[22px] leading-[28px] tracking-[-0.44px] lg:text-[28px] lg:leading-[32px] lg:tracking-[-0.56px]">
                  {stat.value}
                </p>
                <p className="font-poppins text-[13px] leading-[18px] lg:text-[15px] lg:leading-[20px] whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
