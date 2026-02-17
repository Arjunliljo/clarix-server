"use client";

import React, { useState, useRef } from "react";
import { Carousel, Button as AntButton } from "antd";
import { ArrowRight, PenLine, ChevronDown, ChevronUp } from "lucide-react";
import StoryCard from "@/components/common/Cards/storieCard";
import { useReviews } from "@/hooks/review/useReviews";
import Link from "next/link";


// Helper for time ago
function timeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;

  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  return "Just now";
}

export default function StudentStories() {
  const carouselRef = useRef<any>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Fetch more reviews for carousel
  const { data, isLoading, isError } = useReviews(1, 9);
  const reviews = data?.data?.reviews ?? [];

  return (
    <section className="relative w-full overflow-hidden py-16 bg-[#F6F7FF]">
      {/* Background Decor (optional, if needed to match global style) */}

      <div className="px-4 md:px-10">
        <div className="w-full text-center">
          {/* Top Label */}
          <span className="mb-4 inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm mx-auto">
            Student Stories
          </span>

          {/* Scale Heading */}
          <h2 className="mx-auto mb-4 w-full max-w-7xl font-helvetica text-[32px] font-bold leading-tight text-[#162447] md:text-[48px]">
            Real Students. Real Experiences.
          </h2>

          {/* Subheading */}
          <p className="mx-auto mb-8 w-full max-w-5xl text-[16px] text-[#5D6677] md:text-[18px]">
            Over 1,00,000 verified reviews from real students across India —
            helping you make confident college choices.
          </p>

          {/* 'Write a Review' Button */}
          <div className="mb-8 md:mb-16 flex justify-center">
            <Link href="/write-review">
              <button className="group flex items-center gap-2 rounded-full bg-primary px-4 py-2 md:px-8 md:py-3 font-poppins text-[14px] md:text-[16px] font-medium text-white transition-all hover:bg-primary-hover hover:shadow-lg">
                Write a Review
                <PenLine className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative w-full">
          {/* Left Gradient Overlay - Desktop only */}
          <div
            className="pointer-events-none absolute left-0 top-0 z-20 h-full w-[250px] hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, #F6F7FF 60.42%, rgba(246, 247, 255, 0.00) 108.53%)",
            }}
          />
          {/* Right Gradient Overlay - Desktop only */}
          <div
            className="pointer-events-none absolute right-0 top-0 z-20 h-full w-[250px] hidden md:block"
            style={{
              background:
                "linear-gradient(270deg, #F6F7FF 60.42%, rgba(246, 247, 255, 0.00) 108.53%)",
            }}
          />
          {isLoading ? (
            <div className="flex h-[300px] items-center justify-center">
              <p className="text-[#767e92]">Loading reviews...</p>
            </div>
          ) : isError || reviews.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center">
              <p className="text-[#767e92]">No reviews available right now.</p>
            </div>
          ) : (
            <>
              {/* Desktop Carousel */}
              <div className="student-stories-carousel px-2 hidden md:block">
                <Carousel
                  ref={carouselRef}
                  dots={{ className: "custom-dots" }}
                  infinite
                  autoplay
                  autoplaySpeed={5000}
                  slidesToShow={3}
                  slidesToScroll={1}
                  responsive={[
                    {
                      breakpoint: 1024,
                      settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                      },
                    },
                  ]}
                >
                  {reviews.map((review, index) => {
                    // MOCK DATA for missing fields
                    const fallbackRating = 3.5 + (index % 2) * 0.5; // 3.5 or 4.0
                    const fallbackSubRatings = {
                      placements: 4,
                      infrastructure: 3,
                      faculty: 5,
                      campus: 4,
                    };

                    return (
                      <div key={review._id} className="px-2 pt-3 pb-12 h-full flex flex-col">
                        <StoryCard
                          avatarUrl={review.userAvatar}
                          name={review.userName}
                          course={review.collegeName || "Student"}
                          batch="2024" // Mock
                          story={review.content}
                          rating={fallbackRating}
                          reviewTitle="Average infrastructure, needs improvement" // Mock title if not in data
                          subRatings={fallbackSubRatings}
                          timeAgo={timeAgo(review.createdAt)}
                          className="h-full mx-auto"
                        />
                      </div>
                    );
                  })}
                </Carousel>
              </div>

              {/* Mobile List (First 3 only, or all if toggled) */}
              <div className="flex flex-col gap-4 px-2 md:hidden">
                {(showAllMobile ? reviews : reviews.slice(0, 3)).map((review, index) => {
                  // MOCK DATA for missing fields
                  const fallbackRating = 3.5 + (index % 2) * 0.5;
                  const fallbackSubRatings = {
                    placements: 4,
                    infrastructure: 3,
                    faculty: 5,
                    campus: 4,
                  };

                  return (
                    <div key={review._id} className="w-full">
                      <StoryCard
                        avatarUrl={review.userAvatar}
                        name={review.userName}
                        course={review.collegeName || "Student"}
                        batch="2024"
                        story={review.content}
                        rating={fallbackRating}
                        reviewTitle="Average infrastructure, needs improvement"
                        subRatings={fallbackSubRatings}
                        timeAgo={timeAgo(review.createdAt)}
                        className="w-full"
                      />
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Bottom 'Read More' Button */}
        {/* Bottom 'Read More' Button - Mobile Only */}
        <div className="mt-8 flex justify-center md:hidden">
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="flex items-center gap-2 rounded-full border border-[#D0D5DD] bg-white px-4 py-2 font-poppins text-[14px] font-medium text-[#162447] transition-all hover:bg-gray-50 hover:shadow-sm"
          >
            {showAllMobile ? "Read Less Reviews" : "Read More Reviews"}
            {showAllMobile ? (
              <ChevronUp className="h-4 w-4 text-[#162447]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#162447]" />
            )}
          </button>
        </div>
      </div>

      {/* Global Style Override for Antd Carousel Dots to match purple line design */}
      <style jsx global>{`
        .student-stories-carousel .slick-track {
          display: flex !important;
          align-items: stretch;
        }
        .student-stories-carousel .slick-slide {
          height: auto !important;
          display: flex;
          justify-content: center;
          align-items: stretch;
        }
        .student-stories-carousel .slick-slide > div {
          height: 100%;
          width: 100%;
          display: flex;
        }
        .student-stories-carousel .slick-dots {
          bottom: -20px !important;
        }
        .student-stories-carousel .slick-dots li {
          width: 42px;
          height: 5px;
          margin: 0 6px;
        }
        .student-stories-carousel .slick-dots li button {
          width: 100%;
          height: 5px;
          border-radius: 10px;
          background: #E0E0FF;
          opacity: 1;
          transition: all 0.3s;
        }
        .student-stories-carousel .slick-dots li button:before {
          content: none;
        }
        .student-stories-carousel .slick-dots li.slick-active {
          width: 42px;
        }
        .student-stories-carousel .slick-dots li.slick-active button {
          background: #513392; /* Primary Color */
        }
      `}</style>
    </section>
  );
}

