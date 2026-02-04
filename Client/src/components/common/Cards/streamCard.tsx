"use client";
import React, { forwardRef } from "react";

export interface StreamCardProps {
  title: string;
  description: string;
  image: string;
  className?: string;
}

const StreamCard = forwardRef<HTMLDivElement, StreamCardProps>(
  ({ title, description, image, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`shrink-0 bg-white rounded-[26px] p-[24px] shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.05)] hover:shadow-[0px_6px_32.4px_0px_rgba(0,0,0,0.08)] transition-shadow flex flex-col gap-[24px] ${className}`}
      >
        {/* Image */}
        <div className="border-[#f2f2f2] border-[0.5px] border-solid flex items-center p-[5px] rounded-[10px] w-fit">
          <div className="bg-[#faf9f6] border-[#f2f2f2] border-[0.5px] border-solid flex items-center rounded-[10px] w-[55px] h-[55px] justify-center text-[#513392]">
            {image && (
              <img
                src={image}
                alt={title}
                className="w-[40px] h-[40px] object-cover rounded-[8px]"
              />
            )}
          </div>
        </div>

        {/* Title and Description */}
        <div className="flex flex-col gap-[14px] w-full">
          <h3 className="font-helvetica text-[24px] font-medium leading-[28px] tracking-[-0.48px] text-[#162447] whitespace-pre-wrap">
            {title}
          </h3>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
            {description}
          </p>
        </div>
      </div>
    );
  }
);

StreamCard.displayName = "StreamCard";

export default StreamCard;
