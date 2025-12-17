import React from "react";

const defaultImage =
  "http://localhost:3845/assets/eb71958dd86cb1aa6c4106b9c21ab5f2f15e4cf6.png";

export interface BlogCardProps {
  /** Main thumbnail image shown at the top of the card */
  imageUrl?: string;
  /** Published date shown above the title */
  date?: string;
  /** Blog title / headline */
  title?: string;
  /** Optional extra class names for layout control from the parent */
  className?: string;
}

export default function BlogCard({
  imageUrl = defaultImage,
  date = "July 25, 2025",
  title = "List of Colleges for 60-70 Percentile in JEE Main 2026",
  className = "",
}: BlogCardProps) {
  return (
    <article
      className={`bg-white flex flex-col items-stretch pb-[34px] pt-[16px] px-[16px] rounded-[20px] shadow-[1px_6px_41px_rgba(0,0,0,0.04)] font-poppins w-full max-w-[320px] ${className}`}
    >
      {/* Thumbnail */}
      <div className="relative h-[258px] w-full rounded-[10px] overflow-hidden mb-4">
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Meta + CTA */}
      <div className="flex items-center justify-between mb-[18px]">
        <p className="text-[16px] leading-[20px] text-[rgba(19,8,37,0.6)]">
          {date}
        </p>
        <button
          type="button"
          aria-label="Open blog post"
          className="flex items-center justify-center rounded-full border border-[#dac9ff] p-1.5 size-[32px]"
        >
          <span className="inline-flex items-center justify-center size-[24px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#513392]"
              fill="none"
            >
              <path
                d="M8.5 5.5H18.5M18.5 5.5V15.5M18.5 5.5L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* Title */}
      <h3 className="font-helvetica text-[20px] leading-[28px] tracking-[-0.4px] text-[#162447]">
        {title}
      </h3>
    </article>
  );
}
