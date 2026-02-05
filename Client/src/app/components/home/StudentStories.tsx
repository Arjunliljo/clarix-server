"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import StoryCard from "@/components/common/Cards/storieCard";
import { useReviews } from "@/hooks/review/useReviews";
import { useCmsHomepage } from "@/hooks/cms/useCmsHomepage";

export default function StudentStories() {
  const [showAll, setShowAll] = useState(false);

  // First load: 3 reviews, after click: a larger batch to approximate "all"
  const limit = showAll ? 100 : 3;

  const { data, isLoading, isError } = useReviews(1, limit);

  const reviews = data?.data?.reviews ?? [];
  const totalReviews = data?.data?.pagination?.total ?? 0;
  const hasMoreThanInitial = totalReviews > 3;

  // CMS content for this section
  const { contentBlocks } = useCmsHomepage();

  // Prefer block tagged for this section; otherwise fall back to third block (index 2)
  const storiesBlock =
    contentBlocks?.blocks?.find(
      (block) => block.sectionKey === "student-stories"
    ) ?? contentBlocks?.blocks?.[2];

  const title = storiesBlock?.title ?? "";
  const description = storiesBlock?.description ?? "";

  return (
    <section className="w-full bg-[#F6F7FF] py-4 sm:py-16">
      <ContentWrapper className="px-4 md:px-10">
        {/* Top label */}
        <div className="mb-6 flex justify-center">
          <span className="inline-flex rounded-full bg-white px-4 py-1 text-xs font-poppins uppercase tracking-[0.12em] text-[#767E92] shadow-sm">
            Student Stories
          </span>
        </div>

        {/* Heading + description */}
        <div className="mx-auto mb-10  text-center space-y-4">
          <SectionHeading
            title={title}
            className="text-[32px] leading-[40px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px]"
          />
          <SectionDescription className="">
            {description}
          </SectionDescription>
        </div>

        {/* Testimonials grid / Reviews from API */}
        <div className="relative rounded-[28px] min-h-[120px]">
          {isLoading ? (
            <div className="flex justify-center items-center py-8">
              <p className="text-[#767e92] font-poppins text-[14px] leading-[20px]">
                Loading reviews...
              </p>
            </div>
          ) : isError || reviews.length === 0 ? (
            <div className="flex justify-center items-center py-8">
              <p className="text-[#767e92] font-poppins text-[14px] leading-[20px]">
                No reviews available right now.
              </p>
            </div>
          ) : (
            <div className="grid items-start gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
              {reviews.map((review) => (
                <StoryCard
                  key={review._id}
                  avatarUrl={review.userAvatar}
                  name={review.userName}
                  course={review.collegeName || review.reviewType}
                  story={review.content}
                  className={showAll ? "review-expand" : ""}
                />
              ))}
            </div>
          )}

          {/* CTA button */}
          {hasMoreThanInitial && reviews.length > 0 && (
            <div className="mt-8 flex justify-center">
              <Button
                type="button"
                variant="primary"
                className="flex items-center gap-2 rounded-[30px] px-6 py-[10px] font-poppins text-[16px] leading-[20px]"
                onClick={() => setShowAll((prev) => !prev)}
                disabled={isLoading}
              >
                {showAll ? "Show Less" : "Read More Reviews"}
                <ArrowRightIcon width={24} height={24} fill="#FAF9F6" />
              </Button>
            </div>
          )}
        </div>
      </ContentWrapper>
    </section>
  );
}
