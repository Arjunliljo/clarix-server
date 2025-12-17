"use client";

import React, { useState, useEffect, useRef } from "react";
import StreamCard from "@/components/common/Cards/streamCard";

const careerStreams = [
  {
    id: 1,
    title: "Engineering & Technology",
    description: "Build solutions, innovate, and shape the future of tech.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M8 8h8M8 12h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="7"
          y="18"
          fontSize="9"
          fill="currentColor"
          fontFamily="monospace"
          fontWeight="bold"
        >
          &lt;/&gt;
        </text>
      </svg>
    ),
    topCourses: "B.Tech, CSE, AI & DS",
    popularCareers: "Software Engineer, Data Analyst",
  },
  {
    id: 2,
    title: "Medical & Healthcare",
    description: "Help people, explore science, and make a real impact.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M8 10c0-2 1.5-3.5 4-3.5s4 1.5 4 3.5"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M8 14c0 2 1.5 3.5 4 3.5s4-1.5 4-3.5"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M6 12h1M17 12h1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    topCourses: "MBBS, BDS, Nursing",
    popularCareers: "Doctor, Physiotherapist",
  },
  {
    id: 3,
    title: "Management & Business",
    description: "Lead teams, manage brands, build companies.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <rect
          x="4"
          y="6"
          width="16"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M6 14l2-2 2 2 4-4 2 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    topCourses: "BBA, MBA",
    popularCareers: "Marketing Manager, Business Analyst",
  },
  {
    id: 4,
    title: "Arts, Design & Humanities",
    description: "Create, express, and inspire.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle
          cx="10"
          cy="10"
          r="4"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M8 10h4M10 8v4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 18l2-2 2 2 4-4 2 2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    topCourses: "BA, BFA, Fashion Design",
    popularCareers: "Designer, Content Strategist",
  },
];

export default function CareerStreams() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [stepSizePx, setStepSizePx] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const GAP_PX = 24; // Tailwind gap-6

    const measureLayout = () => {
      if (!containerRef.current || !firstCardRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const cardWidth = firstCardRef.current.offsetWidth;

      const perView = Math.max(
        1,
        Math.floor(containerWidth / (cardWidth + GAP_PX))
      );

      setCardsPerView(perView);
      setStepSizePx(cardWidth + GAP_PX);
      setCurrentIndex(0);
    };

    measureLayout();

    if (typeof window !== "undefined") {
      window.addEventListener("resize", measureLayout);
      return () => window.removeEventListener("resize", measureLayout);
    }
  }, []);

  const maxIndex = Math.max(0, careerStreams.length - cardsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="w-full bg-[#F6F7FF] py-16 ">
      <div className=" mx-auto ">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12 max-w-screen-2xl mx-auto px-12">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[519px]">
            <h2 className="font-helvetica text-[36px] lg:text-[48px] font-medium leading-[44px] lg:leading-[48px] tracking-[-0.96px] text-[#162447]">
              Find what you love. Build a career around it.
            </h2>
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[458px] flex flex-col gap-[31px]">
            <p className="font-helvetica text-[16px] leading-[20px] tracking-[-0.32px] text-[#767e92]">
              Start your journey with the field that excites you most. Choose a
              stream you're passionate about and discover the perfect colleges,
              courses, exams, and career paths curated just for you.
            </p>

            <button className="flex items-center gap-2 px-5 py-[10px] rounded-[30px] bg-[#513392] text-[#faf9f6] font-poppins text-[16px] leading-[20px] transition-opacity hover:opacity-90 w-fit">
              Explore All Streams
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="#faf9f6"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative overflow-hidden pt-16  pl-[12.5%] pr-0"
        >
          {/* Navigation Arrows */}
          <div className="absolute right-0 top-0 flex gap-[25px] items-center z-10 max-w-screen-2xl mx-auto px-12">
            {/* Left Arrow Button */}
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center justify-center relative shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                <div className="bg-white border-[#dac9ff] border-[0.5px] border-solid flex items-center p-[4px] rounded-[40px] shadow-[0px_3px_4px_0px_rgba(144,144,144,0.15)] hover:opacity-90 transition-opacity">
                  <div className="relative shrink-0 size-[24px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                        fill="#162447"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </button>

            {/* Right Arrow Button */}
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="bg-[#513392] flex items-center p-[4px] rounded-[40px] shadow-[0px_3px_4px_0px_rgba(144,144,144,0.15)] shrink-0 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="relative shrink-0 size-[24px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
            </button>
          </div>

          <div
            className="flex transition-transform duration-300 ease-in-out gap-6"
            style={{
              transform: `translateX(-${currentIndex * stepSizePx}px)`,
            }}
          >
            {careerStreams.map((stream, index) => (
              <StreamCard
                key={stream.id}
                ref={index === 0 ? firstCardRef : undefined}
                title={stream.title}
                description={stream.description}
                icon={stream.icon}
                topCourses={stream.topCourses}
                popularCareers={stream.popularCareers}
                className="w-[80%] md:w-[42%] lg:w-[28%]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
