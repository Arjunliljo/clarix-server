import React from "react";
import { Button } from "../Button";

type Facility = "Hostel" | "Wifi" | "Sports" | "Labs" | "Library";

export interface CollegeCardProps {
  name?: string;
  location?: string;
  bannerImageUrl?: string;
  logoImageUrl?: string;
  annualFeesRange?: string;
  rating?: number;
  ratingCount?: number;
  popularCourses?: string[];
  avgPackage?: string;
  highestPackage?: string;
  facilities?: Facility[];
}

const defaultFacilities: Facility[] = [
  "Hostel",
  "Wifi",
  "Sports",
  "Labs",
  "Library",
];

const defaultPopularCourses = ["M.Sc", "PhD", "M.Tech", "MBA"];

export default function CollegeCard({
  name = "MIT College of Engineering",
  location = "Mumbai, Maharashtra",
  bannerImageUrl = "http://localhost:3845/assets/14cba04757ce46dd51ece860bda5359625e305e5.png",
  logoImageUrl = "http://localhost:3845/assets/601a1bfdbbfc9f5a6bb5b90f4bbd0a0c9e6e4f31.png",
  annualFeesRange = "₹3L - 4L",
  rating = 4.9,
  ratingCount = 12345,
  popularCourses = defaultPopularCourses,
  avgPackage = "₹20 LPA",
  highestPackage = "₹2.5 Cr",
  facilities = defaultFacilities,
}: CollegeCardProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-[1px_6px_41px_rgba(0,0,0,0.04)] p-4 w-full max-w-[340px] font-poppins">
      {/* Banner */}
      <div className="relative h-[160px] w-full rounded-[10px] overflow-hidden mb-4">
        <img
          src={bannerImageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.75)] via-[rgba(0,0,0,0.25)] to-transparent" />

        {/* College logo + name + location */}
        <div className="absolute left-[10px] bottom-[10px] flex items-center gap-[6px]">
          <div className="w-[24px] h-[24px] rounded-md overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.15)] bg-[#af4b4b] flex items-center justify-center">
            <img
              src={logoImageUrl}
              alt={`${name} logo`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <p className="font-helvetica text-[16px] leading-[20px] font-medium tracking-[-0.32px] text-white">
              {name}
            </p>
            <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[rgba(255,255,255,0.7)]">
              {location}
            </p>
          </div>
        </div>

        {/* Favourite / heart button */}
        <button
          type="button"
          aria-label="Save college"
          className="absolute right-[10px] top-[10px] backdrop-blur-sm bg-[rgba(255,255,255,0.2)] border border-[rgba(255,255,255,0.35)] rounded-full p-[6px] shadow-[-11px_-10px_48px_-12px_rgba(0,0,0,0.15),-2px_-2px_12px_-8px_rgba(0,0,0,0.15)]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12.1 19.3L12 19.4L11.9 19.3C7.14 15.36 4 12.54 4 9.5C4 7.5 5.5 6 7.5 6C9.04 6 10.54 6.99 11.07 8.36H12.93C13.46 6.99 14.96 6 16.5 6C18.5 6 20 7.5 20 9.5C20 12.54 16.86 15.36 12.1 19.3Z"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
          </svg>
        </button>
      </div>

      {/* Fees + rating */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col gap-2">
          <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92]">
            Ava:Annual Fees
          </p>
          <p className="font-helvetica text-[20px] leading-[28px] tracking-[-0.4px] text-[#162447]">
            {annualFeesRange}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-[#fff4ae] rounded-full px-[8px] py-[4px] flex items-center gap-[4px]">
            <span className="inline-flex size-[16px] items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="#f8b400"
              >
                <path d="M12 2L14.09 8.26L20.97 8.27L15.45 12.14L17.55 18.4L12 14.52L6.45 18.4L8.55 12.14L3.03 8.27L9.91 8.26L12 2Z" />
              </svg>
            </span>
            <p className="font-helvetica text-[12px] leading-[14px] font-medium tracking-[-0.24px] text-[#162447]">
              {rating.toFixed(1)}
            </p>
          </div>
          <p className="font-helvetica text-[12px] leading-[14px] tracking-[-0.24px] text-[#767e92] opacity-60 whitespace-nowrap">
            ({ratingCount.toLocaleString()})
          </p>
        </div>
      </div>

      {/* Popular courses */}
      <div className="mb-4">
        <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92] mb-2">
          Popular Courses
        </p>
        <div className="flex flex-wrap gap-[6px]">
          {popularCourses.map((course) => (
            <span
              key={course}
              className="inline-flex items-center justify-center rounded-full bg-[#f6f7ff] px-[10px] py-[6px] font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#162447]"
            >
              {course}
            </span>
          ))}
        </div>
      </div>

      {/* Placements card */}
      <div className="bg-[#f6f7ff] rounded-[10px] px-[12px] py-[10px] mb-4">
        <p className="font-helvetica text-[14px] leading-[15px] tracking-[-0.28px] text-[#513392] mb-3">
          Placements
        </p>
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-[4px]">
            <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92]">
              Avg Package
            </p>
            <p className="font-helvetica text-[16px] leading-[20px] tracking-[-0.32px] text-[#162447]">
              {avgPackage}
            </p>
          </div>
          <div className="flex flex-col gap-[4px]">
            <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92]">
              Highest Package
            </p>
            <p className="font-helvetica text-[16px] leading-[20px] tracking-[-0.32px] text-[#162447]">
              {highestPackage}
            </p>
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="mb-5">
        <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92] mb-2">
          Facilities
        </p>
        <div className="flex flex-wrap items-center gap-[12px] text-center">
          {facilities.map((facility) => (
            <div
              key={facility}
              className="flex flex-col items-center gap-[4px]"
            >
              <div className="bg-[#f6f7ff] rounded-full p-[6px] flex items-center justify-center">
                <span className="text-[#513392]">
                  {/* Simple icon placeholder per facility type */}
                  {facility === "Hostel" && "🏠"}
                  {facility === "Wifi" && "📶"}
                  {facility === "Sports" && "🏅"}
                  {facility === "Labs" && "🧪"}
                  {facility === "Library" && "📚"}
                </span>
              </div>
              <p className="font-helvetica text-[12px] leading-[15px] tracking-[-0.24px] text-[#767e92]">
                {facility}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="primary"
          size="md"
          className="rounded-[30px] px-6 py-[10px] shadow-[0px_10px_30px_rgba(81,51,146,0.35)]"
        >
          View Details
        </Button>

        <Button
          variant="secondary"
          size="md"
          className="rounded-[40px] border-[#513392] border px-4 py-[10px] text-[14px] leading-[20px]"
        >
          Add to Compare
        </Button>
      </div>
    </div>
  );
}
