"use client";

import React from "react";
import { BookmarkIcon, ClockIcon } from "@/components/common/Icons";

export interface BlogCardHorizontalProps {
  id?: number;
  imageUrl: string;
  category: string;
  readTime: string;
  title: string;
  onReadMore?: () => void;
  onBookmark?: () => void;
}

export default function BlogCardHorizontal({
  imageUrl,
  category,
  readTime,
  title,
  onReadMore,
  onBookmark,
}: BlogCardHorizontalProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)] h-[178px] flex items-center pl-4 pr-14 py-4">
      {/* Image */}
      <div className="w-[145px] h-[145px] rounded-[8px] overflow-hidden flex-shrink-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-[21.333px] pl-[21.333px] py-[21.333px] flex-1">
        {/* Category and Read Time */}
        <div className="flex items-center justify-between">
          <div className="bg-[#f6f7ff] border-[1.333px] border-[rgba(255,255,255,0.05)] rounded-[50px] px-3 py-2">
            <p className="font-poppins text-[12px] leading-[20px] text-[#513392]">
              {category}
            </p>
          </div>
          <div className="flex items-center gap-[10.667px]">
            <ClockIcon width={21.333} height={21.333} fill="#767e92" />
            <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
              {readTime}
            </p>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px] line-clamp-2 max-w-[435px]">
          {title}
        </h3>

        {/* Read More and Bookmark */}
        <div className="flex items-center justify-between">
          <button
            onClick={onReadMore}
            className="font-poppins text-[14px] leading-[20px] text-[#513392] hover:underline"
          >
            Read more →
          </button>
          <button
            onClick={onBookmark}
            className="border border-[#dac9ff] rounded-[40px] p-1 hover:bg-[#f6f7ff] transition-colors"
            aria-label="Bookmark"
          >
            <BookmarkIcon
              width={24}
              height={24}
              fill="none"
              className="stroke-[#513392]"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
