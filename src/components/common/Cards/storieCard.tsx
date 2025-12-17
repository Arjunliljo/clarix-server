import React from "react";

const defaultAvatar =
  "http://localhost:3845/assets/5494b940bf7438a0dc0315081e3bd6586cc8cbfb.png";
const defaultDivider =
  "http://localhost:3845/assets/0b23b4993e83fa7bb4ed554862eabd85c8512cfa.svg";

export interface StoryCardProps {
  avatarUrl?: string;
  name?: string;
  course?: string;
  story?: string;
  /** Optional extra class names to control width / layout from parent */
  className?: string;
}

export default function StoryCard({
  avatarUrl = defaultAvatar,
  name = "Rahul Verma",
  course = "M.Sc Physics at IISc Bangalore",
  story = "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
  className = "",
}: StoryCardProps) {
  return (
    <div
      className={`relative w-full max-w-[453px] rounded-[20px] bg-white shadow-[0_7px_32.4px_rgba(0,0,0,0.07)] overflow-hidden font-poppins ${className}`}
    >
      {/* Header: avatar + name + course */}
      <div className="flex items-center gap-[10px] px-5 pt-5">
        <div className="relative h-[50px] w-[50px] shrink-0 rounded-[10px] overflow-hidden bg-[#d9d9d9]">
          <img
            src={avatarUrl}
            alt={name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <p className="font-helvetica text-[20px] leading-[28px] tracking-[-0.4px] text-[#162447]">
            {name}
          </p>
          <p className="text-[16px] leading-[20px] text-[#767e92]">{course}</p>
        </div>
      </div>

      {/* Divider line (subtle SVG from design) */}
      <div className="mt-4 flex justify-center px-5">
        <img
          src={defaultDivider}
          alt=""
          className="h-px w-full max-w-[413px]"
        />
      </div>

      {/* Story text */}
      <p className="px-5 pb-5 pt-4 text-[16px] leading-[20px] text-[#767e92]">
        “{story}”
      </p>
    </div>
  );
}
