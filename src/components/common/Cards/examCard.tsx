import React from "react";
import { Badge } from "../badge";
import { Button } from "../Button";

export interface ExamCardProps {
  tagLabel?: string;
  statusLabel?: string;
  title?: string;
  subtitle?: string;
  registrationLabel?: string;
  registrationDate?: string;
  examDateLabel?: string;
  examDate?: string;
  eligibility?: string;
  collegesInfo?: string;
}

export default function ExamCard({
  tagLabel = "scholarship",
  statusLabel = "Closing Soon",
  title = "Minority 2025",
  subtitle = "Joint Entrance Examination Main\nRegistration Open",
  registrationLabel = "Registration",
  registrationDate = "15 March",
  examDateLabel = "Exam Date",
  examDate = "3 Jun",
  eligibility = "12th Pass / Appearing Students",
  collegesInfo = "200+ colleges accepting this exam",
}: ExamCardProps) {
  return (
    <div className="w-full max-w-[340px] rounded-[24px] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.08)] px-5 py-4 font-poppins">
      {/* Top badges */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <Badge>{tagLabel}</Badge>
        <Badge variant="danger">{statusLabel}</Badge>
      </div>

      {/* Main content row */}
      <div className="flex items-start gap-3">
        <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-[#e5e7f2]" />
        <div className="flex flex-col gap-[2px]">
          <p className="font-helvetica text-[16px] leading-[20px] font-medium tracking-[-0.32px] text-[#162447]">
            {title}
          </p>
          <p className="whitespace-pre-line text-[11px] leading-[14px] text-[#767e92]">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 h-px bg-[#f0f0f5]" />

      {/* Dates row */}
      <div className="mb-4 grid grid-cols-2 gap-3 bg-[#f6f7ff] rounded-[10px]">
        <div className="rounded-[10px] bg-[#f6f7ff] px-3 py-2">
          <p className="mb-1 text-[10px] leading-[12px] text-[#767e92]">
            {registrationLabel}
          </p>
          <p className="text-[13px] leading-[16px] font-medium text-[#162447]">
            {registrationDate}
          </p>
        </div>
        <div className="rounded-[10px] bg-[#f6f7ff] px-3 py-2">
          <p className="mb-1 text-[10px] leading-[12px] text-[#767e92]">
            {examDateLabel}
          </p>
          <p className="text-[13px] leading-[16px] font-medium text-[#162447]">
            {examDate}
          </p>
        </div>
      </div>

      {/* Details text */}
      <div className="mb-5 space-y-1.5 text-[11px] leading-[16px] text-[#767e92]">
        <div className="flex items-start gap-1.5">
          <span className="mt-[3px] text-xs">⚙️</span>
          <p>{eligibility}</p>
        </div>
        <div className="flex items-start gap-1.5">
          <span className="mt-[3px] text-xs">🏛️</span>
          <p>{collegesInfo}</p>
        </div>
      </div>

      {/* CTA */}
      <Button
        type="button"
        variant="primary"
        size="md"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#513392] to-[#7e56d3] text-[13px] leading-[18px] shadow-[0_10px_30px_rgba(81,51,146,0.4)] hover:from-[#43297a] hover:to-[#6a46c0]"
      >
        <span>View Details</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
            fill="currentColor"
          />
        </svg>
      </Button>
    </div>
  );
}
