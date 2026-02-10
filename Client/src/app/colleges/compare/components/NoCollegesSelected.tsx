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
  isLoading?: boolean;
  error?: string | null;
}

export default function NoCollegesSelected({
  onLoadSample,
  isLoading = false,
  error = null,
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
            src="https://res.cloudinary.com/ds07e7rod/image/upload/v1770699792/undraw_city-girl_b84p_1_oyfrhp.png"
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
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={handleLoadSample}
              disabled={isLoading}
              className="border border-[#513392] flex items-center gap-[4px] px-[14px] py-[10px] rounded-[40px] hover:bg-[#513392]/5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-[#513392]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="font-poppins leading-[20px] text-[#513392] text-[16px] whitespace-nowrap">
                    Loading...
                  </span>
                </>
              ) : (
                <>
                  <PlusIcon width={20} height={20} fill="#513392" />
                  <span className="font-poppins leading-[20px] text-[#513392] text-[16px] whitespace-nowrap">
                    Load Sample Comparison
                  </span>
                </>
              )}
            </button>
            {error && (
              <p className="text-red-500 text-sm mt-2 text-center max-w-[400px]">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
