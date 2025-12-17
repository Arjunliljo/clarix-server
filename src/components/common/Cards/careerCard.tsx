import React from "react";
import { Button } from "../Button";

const defaultLogo =
  "http://localhost:3845/assets/45ee943941d519d6fb85cc54dc5b70a599f65af8.png";
const defaultEmploymentIcon =
  "http://localhost:3845/assets/3b74e1299739f9f8531114f99e739226bbae2e4c.svg";
const defaultModeIcon =
  "http://localhost:3845/assets/ae6344a427100370eb4e204fb2c9f00e93a56f09.svg";

export interface CareerCardProps {
  title?: string;
  company?: string;
  logoUrl?: string;
  employmentType?: string;
  workMode?: string;
  ctaLabel?: string;
}

export default function CareerCard({
  title = "Marketing Analyst",
  company = "Deloitte",
  logoUrl = defaultLogo,
  employmentType = "Full-time",
  workMode = "On-site",
  ctaLabel = "Apply",
}: CareerCardProps) {
  return (
    <div className="w-full max-w-[420px] rounded-[20px] bg-white shadow-[1px_6px_41px_rgba(0,0,0,0.04)] overflow-hidden font-poppins">
      <div className="flex items-center justify-between px-[14px] py-[14px]">
        {/* Left: logo + text */}
        <div className="flex items-center gap-[10px]">
          <div className="relative size-[56px] shrink-0 rounded-[16px] bg-black shadow-[0_1px_4px_rgba(0,0,0,0.05)] overflow-hidden flex items-center justify-center">
            <img
              src={logoUrl}
              alt={company}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-[8px] w-[180px]">
            <div className="flex flex-col gap-[4px]">
              <p className="font-helvetica text-[18px] leading-[24px] tracking-[-0.36px] text-[#162447]">
                {title}
              </p>
              <p className="font-helvetica text-[14px] leading-[20px] tracking-[-0.28px] text-[#767e92]">
                {company}
              </p>
            </div>

            <div className="flex items-center gap-[8px] text-[#767e92]">
              <div className="flex items-center gap-[4px] text-[12px] leading-[20px]">
                <span className="inline-flex size-[12px]">
                  <img
                    src={defaultEmploymentIcon}
                    alt="employment type"
                    className="w-full h-full"
                  />
                </span>
                <span>{employmentType}</span>
              </div>

              <div className="flex items-center gap-[4px] text-[12px] leading-[20px]">
                <span className="inline-flex size-[12px]">
                  <img
                    src={defaultModeIcon}
                    alt="work mode"
                    className="w-full h-full"
                  />
                </span>
                <span>{workMode}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: CTA */}
        <Button
          type="button"
          variant="primary"
          size="md"
          className="rounded-[30px] bg-[#513392] px-6 py-[10px] text-[14px] leading-[20px] shadow-none hover:bg-[#3f2672]"
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
