"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/common/Button";
import StreamCard from "@/components/common/Cards/streamCard";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LaptopIcon,
  CodeIcon,
  StethoscopeIcon,
  HeartRateIcon,
  BusinessSuitCaseIcon,
  GraphUpIcon,
  PaintIcon,
  CropIcon,
} from "@/components/common/Icons";
import { useRouter } from "next/navigation";
const careerStreams = [
  {
    id: 1,
    title: "Engineering & Technology",
    description: "Build solutions, innovate, and shape the future of tech.",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <LaptopIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <CodeIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
    topCourses: "B.Tech, CSE, AI & DS",
    popularCareers: "Software Engineer, Data Analyst",
  },
  {
    id: 2,
    title: "Medical & Healthcare",
    description: "Help people, explore science, and make a real impact.",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <StethoscopeIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <HeartRateIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
    topCourses: "MBBS, BDS, Nursing",
    popularCareers: "Doctor, Physiotherapist",
  },
  {
    id: 3,
    title: "Management & Business",
    description: "Lead teams, manage brands, build companies.",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <BusinessSuitCaseIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <GraphUpIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
    topCourses: "BBA, MBA",
    popularCareers: "Marketing Manager, Business Analyst",
  },
  {
    id: 4,
    title: "Arts, Design & Humanities",
    description: "Create, express, and inspire.",
    icon: (
      <div className="relative w-[32px] h-[32px]">
        <PaintIcon
          width={22}
          height={22}
          className="absolute left-0 top-0 opacity-70"
        />
        <CropIcon
          width={22}
          height={22}
          className="absolute right-0 bottom-0"
        />
      </div>
    ),
    topCourses: "BA, BFA, Fashion Design",
    popularCareers: "Designer, Content Strategist",
  },
];

export default function CareerStreams() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [stepSizePx, setStepSizePx] = useState(0);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const GAP_PX = 24;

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

  const handleExploreAllStreams = () => { 
    router.push("/courses");
  };
  return (
    <section className="w-full bg-[#F6F7FF] py-4 sm:py-16  px-4 sm:px-0">
      <div className=" mx-auto ">
        {/* Hero Section */}
        <ContentWrapper className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-50 mb-12 px-0 sm:px-10">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[519px]">
            <SectionHeading
              title="Find what you love. Build a career around it."
              className=" "
            />
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[458px] flex flex-col gap-[31px]">
            <SectionDescription>
              Start your journey with the field that excites you most. Choose a
              stream you're passionate about and discover the perfect colleges,
              courses, exams, and career paths curated just for you.
            </SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-2 px-5 py-[10px] rounded-[30px] font-poppins text-[16px] leading-[20px] w-fit"
              onClick={handleExploreAllStreams}
            >
              Explore All Streams
              <ArrowRightIcon width={24} height={24} fill="#faf9f6" />
            </Button>
          </div>
        </ContentWrapper>

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative overflow-hidden pt-16 pl-0 sm:pl-[14.5%] pr-0"
        >
          {/* Navigation Arrows */}
          <div className="absolute right-0 top-0 flex gap-[25px] items-center z-10 mx-auto px-0 sm:px-12">
            {/* Left Arrow Button */}
            <Button
              variant="secondaryRound"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center justify-center relative shrink-0 rounded-full w-10 h-10 border-[#dac9ff] border border-solid shadow-[0px_3px_4px_0px_rgba(144,144,144,0.15)] !p-0"
            >
              <ChevronLeftIcon width={24} height={24} fill="#162447" />
            </Button>

            {/* Right Arrow Button */}
            <Button
              variant="primaryRound"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="flex items-center justify-center w-10 h-10 rounded-full shadow-[0px_3px_4px_0px_rgba(144,144,144,0.15)] shrink-0 !p-0"
            >
              <ChevronRightIcon width={24} height={24} fill="#ffffff" />
            </Button>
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
                className="w-full sm:w-[80%] md:w-[42%] lg:w-[28%]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
