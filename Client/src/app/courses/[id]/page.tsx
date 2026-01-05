"use client";

import { useParams } from "next/navigation";

import HeroSection from "./components/heroSection/HeroSection";
import {
  coursesDummyData,
  courseDetailFaqsData,
} from "@/app/utilities/DummyData";
import TabsSection from "./components/tabsSection/TabsSection";
import DescriptionSection from "./components/descriptionSection/DescriptionSection";
import WhyChooseSection from "./components/whyChooseSection/WhyChooseSection";
import WhatWillYouLearn from "./components/whatWillYouLearn/WhatWillYouLearn";
import CurriculumSection from "./components/curriculumSection/CurriculumSection";
import CareerPathsSection from "./components/careerPathsSection/CareerPathsSection";
import CollegesOfferingSection from "./components/collegesOfferingSection/CollegesOfferingSection";
import StudentReviews from "@/app/components/common/StudentReviews";
import FAQ from "@/app/components/common/FAQ";

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params?.id ? parseInt(params.id as string) : 1;

  // Find course by ID or use first course as default
  const course =
    coursesDummyData.find((c) => c.id === courseId) || coursesDummyData[0];

  return (
    <div className="bg-[#FDFDFD] w-full min-h-screen">
      <HeroSection course={course} />
      <TabsSection />
      <DescriptionSection />
      <WhyChooseSection />
      <WhatWillYouLearn />
      <CurriculumSection />
      <CareerPathsSection />
      <CollegesOfferingSection />
      <StudentReviews />
      <FAQ questions={courseDetailFaqsData} />
    </div>
  );
}
