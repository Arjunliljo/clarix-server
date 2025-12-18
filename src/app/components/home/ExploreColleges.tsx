import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import CollegeCard from "@/components/common/Cards/collageCard";
import ArrowRightIcon from "@/components/common/Icons/ArrowRight";
import {
  BadgeIcon,
  FundingIcon,
  MedalIcon,
  ShieldIcon,
} from "@/components/common/Icons";

const collegeCards = [
  {
    id: 1,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image:
      "http://localhost:3845/assets/14cba04757ce46dd51ece860bda5359625e305e5.png",
    logo: "http://localhost:3845/assets/601a1bfdbbfc9f5a6bb5b90f4bbd0a0c9e6e4f31.png",
  },
  {
    id: 2,
    name: "SDM Institute of Management",
    location: "Mumbai, Maharashtra",
    image:
      "http://localhost:3845/assets/5e9f36face08d0a0b84df70a0d8c25a216e302b6.png",
    logo: "http://localhost:3845/assets/36c5d92c7beffbbe576b35ff015f9d68841a4792.png",
  },
  {
    id: 3,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image:
      "http://localhost:3845/assets/a3c6bcb54e057611272ab76db675b723e5244cda.png",
    logo: "http://localhost:3845/assets/51f5d97c1fb0a2a66443485149cec10d26c4c109.png",
  },
  {
    id: 4,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image:
      "http://localhost:3845/assets/01f16ed6253855ce7c34d7051bf78150e3e29e23.png",
    logo: "http://localhost:3845/assets/601a1bfdbbfc9f5a6bb5b90f4bbd0a0c9e6e4f31.png",
  },
];

export default function ExploreColleges() {
  return (
    <section className="w-full bg-white py-16 ">
      <div className=" mx-auto ">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-50 mb-12 max-w-screen-2xl mx-auto px-12">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[600px]">
            <SectionHeading
              title="Browse Colleges Easily — Compare What Matters Most"
              className="text-[36px] lg:text-[48px] leading-[44px] lg:leading-[48px]"
            />
          </div>

          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[358px] flex flex-col gap-[31px]">
            <SectionDescription>
              Explore verified colleges, review fees, placements, facilities,
              and student experiences — then compare them side-by-side
              instantly.
            </SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-2 px-5 py-[10px] rounded-[30px] font-poppins text-[16px] leading-[20px] w-fit"
            >
              View All Colleges
              <ArrowRightIcon width={24} height={24} />
            </Button>
          </div>
        </div>
        <div className="max-w-screen-2xl mx-auto px-12">
          {/* Filters */}
          <div className="mb-8 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-full bg-[#513392] px-4 py-2 text-sm font-medium text-white shadow-sm">
              <MedalIcon width={16} height={16} fill="white" />
              <span>By Reviews</span>
            </button>
            <button className="flex items-center gap-2 rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <BadgeIcon width={16} height={16} />
              <span>By Placements</span>
            </button>
            <button className="flex items-center gap-2 rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <FundingIcon width={16} height={16} />
              <span>By Fees</span>
            </button>
            <button className="flex items-center gap-2 rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <ShieldIcon width={16} height={16} />
              <span>Featured</span>
            </button>
          </div>

          {/* Cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {collegeCards.map((college) => (
              <CollegeCard
                key={college.id}
                name={college.name}
                location={college.location}
                bannerImageUrl={college.image}
                logoImageUrl={college.logo}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
