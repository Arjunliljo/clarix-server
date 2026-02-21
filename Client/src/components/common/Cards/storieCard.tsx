import React, { useState } from "react";
import { Rate } from "antd";

const defaultAvatar = "/dummyImg/student.jpg";

export interface StoryCardProps {
  avatarUrl?: string;
  name?: string;
  course?: string;
  batch?: string;
  story?: string;
  rating?: number;
  reviewTitle?: string;
  subRatings?: {
    placements?: number;
    infrastructure?: number;
    faculty?: number;
    campus?: number;
    valueForMoney?: number;
  };
  timeAgo?: string;
  className?: string;
}

export default function StoryCard({
  avatarUrl = defaultAvatar,
  name = "Rahul Verma",
  course = "B.Tech Mechanical",
  batch = "2024",
  story = "While the college has decent faculty and good industry connections for placements, the infrastructure needs significant upgrades. Some labs have outdated equipment and hostel facilities could be better. Campus life is vibrant with many clubs and events. Placements for core branches need improvement compared to CS/IT branches.",
  rating = 3.5,
  reviewTitle = "Average infrastructure, needs improvement",
  subRatings = {
    placements: 4,
    infrastructure: 3,
    faculty: 5,
    campus: 4,
  },
  timeAgo = "2 months ago",
  className = "",
}: StoryCardProps) {
  const [expanded, setExpanded] = useState(false);

  // Truncate logic
  const MAX_LENGTH = 160;
  const isLong = story.length > MAX_LENGTH;
  const displayedStory =
    !expanded && isLong ? story.slice(0, MAX_LENGTH) + "..." : story;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between rounded-[20px] md:rounded-[24px] bg-white p-3 md:p-6 shadow-sm transition-all hover:shadow-md ${className}`}
    >
      {/* Top Row: User Info + Rating */}
      <div className="mb-3 md:mb-4 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          <div className="h-[32px] w-[32px] md:h-[48px] md:w-[48px] shrink-0 overflow-hidden rounded-full bg-gray-200">
            <img
              src={avatarUrl}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h4 className="font-sans text-[13px] md:text-[16px] font-semibold text-[#162447] leading-tight truncate">
              {name}
            </h4>
            <p className="font-sans text-[10px] md:text-[12px] text-[#767E92] truncate">
              {course} • {batch}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-0 scale-[0.6] md:scale-100 origin-right shrink-0 whitespace-nowrap">
          <Rate
            disabled
            defaultValue={rating}
            allowHalf
            className="text-[12px] md:text-[14px] text-[#FFB800] !leading-none whitespace-nowrap"
          />
          <span className="font-sans text-[14px] md:text-[14px] font-medium text-[#162447]">
            {rating}
          </span>
        </div>
      </div>

      {/* Review Content */}
      <div className="mb-3 md:mb-4 flex-grow">
        <h3 className="mb-1 md:mb-2 font-sans text-[14px] md:text-[16px] font-bold text-[#162447] leading-snug">
          {reviewTitle}
        </h3>
        <p className="font-sans text-[12px] md:text-[14px] leading-[18px] md:leading-[22px] text-[#5D6677]">
          {displayedStory}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-1 font-sans text-[12px] md:text-[14px] font-medium text-primary hover:underline"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}
      </div>

      {/* Sub-ratings */}
      <div className="mb-0 md:mb-4 flex flex-wrap gap-x-1.5 gap-y-1 rounded-lg bg-[#F9FAFB] p-1.5 md:p-3">
        {Object.entries(subRatings).map(([key, value]) => (
          (value !== undefined) && (
            <div key={key} className="flex items-center gap-0.5 whitespace-nowrap">
              <span className="font-sans text-[9px] md:text-[10px] capitalize text-[#767E92]">
                {key}:
              </span>
              <div className="flex scale-[0.65] md:scale-100 origin-left -ml-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-[10px] ${i < value ? "text-[#FFB800]" : "text-gray-300"
                      }`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          )
        ))}
      </div>

      {/* Footer: Time Ago */}
      <div className="text-right hidden md:block">
        <p className="font-sans text-[10px] md:text-[12px] text-[#9AA2B1]">{timeAgo}</p>
      </div>
    </div>
  );
}

