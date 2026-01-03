"use client";

import React from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";

// Plus icon component
const PlusIcon = ({
  width = 20,
  height = 20,
  fill = "#513392",
}: {
  width?: number;
  height?: number;
  fill?: string;
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 4V16M4 10H16"
      stroke={fill}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Image assets from Figma
const imgUndrawCityGirlB84P1 =
  "http://localhost:3845/assets/35bae097d0627b636e59a2ba1ca42db3f70d14de.svg";

interface NoCollegesSelectedProps {
  onLoadSample?: () => void;
}

export default function NoCollegesSelected({
  onLoadSample,
}: NoCollegesSelectedProps) {
  const handleLoadSample = () => {
    if (onLoadSample) {
      onLoadSample();
    } else {
      // TODO: Implement load sample comparison functionality
      console.log("Load sample comparison clicked");
    }
  };

  return (
    <ContentWrapper className="py-16">
      <div className="flex flex-col gap-[34px] items-center w-full">
        {/* Illustration */}
        <div className="h-[220px] w-[367.413px] shrink-0">
          <img
            alt="City girl illustration"
            className="block max-w-none w-full h-full object-contain"
            src={imgUndrawCityGirlB84P1}
          />
        </div>

        {/* Text Content */}
        <div className="flex flex-col gap-[34px] items-center w-full">
          <div className="flex flex-col gap-[24px] items-center w-full">
            <h2 className="font-helvetica leading-[48px] text-[#162447] text-[48px] tracking-[-0.96px] text-center">
              No Colleges Selected
            </h2>
            <p className="leading-[22px] text-[#767e92] text-[20px] text-center tracking-[-0.4px] max-w-[323px]">
              Select colleges to compare their fees, placements, rankings, and
              more.
            </p>
          </div>

          {/* Load Sample Comparison Button */}
          <button
            onClick={handleLoadSample}
            className="border border-[#513392] flex items-center gap-[4px] px-[14px] py-[10px] rounded-[40px] hover:bg-[#513392]/5 transition-colors cursor-pointer"
          >
            <PlusIcon width={20} height={20} fill="#513392" />
            <span className="font-poppins leading-[20px] text-[#513392] text-[16px] whitespace-nowrap">
              Load Sample Comparison
            </span>
          </button>
        </div>
      </div>
    </ContentWrapper>
  );
}
