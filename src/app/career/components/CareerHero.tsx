"use client";

import React from "react";
import { ChevronRightIcon } from "@/components/common/Icons";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function CareerHero() {
  return (
    <section className="relative min-h-[560px] w-full overflow-hidden bg-gradient-to-br from-[#513392] via-[#6041ad] to-[#6846b6]">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[470px] top-[136px] h-[640.54px] w-[403.928px] flex items-center justify-center">
          <div className="h-[383px] w-[628px] rotate-[268.07deg] opacity-20">
            <svg
              width="628"
              height="383"
              viewBox="0 0 628 383"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M314 0C487.5 0 628 85.5 628 191.5C628 297.5 487.5 383 314 383C140.5 383 0 297.5 0 191.5C0 85.5 140.5 0 314 0Z"
                fill="white"
                fillOpacity="0.1"
              />
            </svg>
          </div>
        </div>
        <div className="absolute right-[109px] top-[-68px] h-[306.309px] w-[392.668px] flex items-center justify-center">
          <div className="h-[383px] w-[293.579px] rotate-[268.07deg] opacity-20">
            <svg
              width="293"
              height="383"
              viewBox="0 0 293 383"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M146.5 0C227.5 0 293 85.5 293 191.5C293 297.5 227.5 383 146.5 383C65.5 383 0 297.5 0 191.5C0 85.5 65.5 0 146.5 0Z"
                fill="white"
                fillOpacity="0.1"
              />
            </svg>
          </div>
        </div>
      </div>

      <ContentWrapper className="relative h-full py-16">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-[2px]">
          <p className="font-poppins text-[16px] leading-[20px] text-[rgba(255,255,255,0.87)]">
            Home
          </p>
          <ChevronRightIcon
            width={12}
            height={12}
            fill="rgba(255,255,255,0.87)"
          />
          <p className="font-helvetica font-light text-[16px] leading-[20px] text-[rgba(255,255,255,0.87)] tracking-[-0.32px]">
            Career
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-[40px] items-start max-w-[721px]">
          <div className="flex flex-col gap-[30px]">
            <h1 className="font-helvetica font-medium leading-[40px] sm:leading-[48px] text-white text-[36px] sm:text-[48px] tracking-[-0.96px]">
              Work With Us to Make Education Transparent for Everyone
            </h1>
            <p className="font-poppins text-[14px] sm:text-[16px] leading-[20px] text-[rgba(255,255,255,0.7)] max-w-[581px]">
              Join a mission-driven team shaping India's most transparent,
              student-first education discovery platform — trusted by thousands
              of learners, parents, and institutions.
            </p>
          </div>
          <Button
            variant="secondaryRound"
            size="lg"
            className="border border-[rgba(255,255,255,0.75)] bg-transparent text-white hover:bg-white/10 px-[18px] py-[14px] rounded-[40px]"
          >
            <div className="flex items-center gap-[4px]">
              <span>See Open Roles</span>
              <ArrowRightIcon width={24} height={24} fill="white" />
            </div>
          </Button>
        </div>
      </ContentWrapper>
    </section>
  );
}
