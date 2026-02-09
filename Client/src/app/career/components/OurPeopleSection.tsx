"use client";

import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import Image from "next/image";
import { useCmsCareerPage } from "@/hooks/cms/useCmsCareerpage";

const teamImages = [
  "/dummyimg/blogcard.png", // Replace with actual team images
  "/dummyimg/blogcard.png",
  "/dummyimg/blogcard.png",
  "/dummyimg/blogcard.png",
];

export default function OurPeopleSection() {
  const { secondSection } = useCmsCareerPage();

  return (
    <section className="bg-white py-20">
      <ContentWrapper className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-[30px] max-w-[742px]">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[24px] md:text-[48px] tracking-[-0.96px] max-w-[375px]">
            {secondSection?.primaryHeadline || "Our People Make Clarix What It Is"}
          </h2>
          <div className="font-poppins leading-[20px] text-[#767e92] text-[14px] md:text-[16px] space-y-4">
            <p>
              {secondSection?.paragraph}
            </p>

          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamImages.map((image, index) => (
            <div
              key={index}
              className="h-[250px] sm:h-[280px] lg:h-[300px] w-full relative rounded-[16px] overflow-hidden"
            >
              <Image
                src={image}
                alt={`Team member ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </ContentWrapper>
    </section>
  );
}
