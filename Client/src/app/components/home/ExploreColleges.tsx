"use client";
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
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { useRouter } from "next/navigation";
import { useColleges } from "@/hooks/college/useColleges";
import { useCmsHomepage } from "@/hooks/cms/useCmsHomepage";
const collegeCards = [
  {
    id: 1,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image: "",
    logo: "",
  },
  {
    id: 2,
    name: "SDM Institute of Management",
    location: "Mumbai, Maharashtra",
    image: "",
    logo: "",
  },
  {
    id: 3,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image: "",
    logo: "",
  },
  {
    id: 4,
    name: "MIT College of Engineering",
    location: "Mumbai, Maharashtra",
    image: "",
    logo: "",
  },
];

export default function ExploreColleges() {
  const { colleges, isLoading, error } = useColleges({ limit: 4 });
  const router = useRouter();
  const { contentBlocks } = useCmsHomepage();

  const firstContentBlock = contentBlocks?.blocks?.[0];
  const title = firstContentBlock?.title ?? "";
  const description = firstContentBlock?.description ?? "";

  return (
    <section className="w-full bg-white py-4 sm:py-16">
      <ContentWrapper className="px-4 sm:px-10">
        {/* Hero Section */}

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-50 mb-12 ">
          {/* Left: Heading */}
          <div className="flex-1 lg:w-[600px]">
            <SectionHeading title={title} className=" " />
          </div>
          {/* Right: Description and Button */}
          <div className="flex-1 lg:w-[358px] flex flex-col gap-[31px]">
            <SectionDescription>{description}</SectionDescription>

            <Button
              variant="primary"
              className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-5 sm:py-[10px] rounded-[30px] font-poppins text-[13px] sm:text-[16px] leading-[16px] sm:leading-[20px] w-fit whitespace-nowrap"
              onClick={() => router.push("/colleges")}
            >
              View All Colleges
              <ArrowRightIcon width={16} height={16} className="sm:w-[24px] sm:h-[24px]" />
            </Button>
          </div>
        </div>
        <div className="">
          {/* Filters */}
          <div className="mb-8 flex flex-nowrap gap-3 overflow-x-auto sm:flex-wrap sm:overflow-x-visible">
            <button className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#513392] px-4 py-2 text-sm font-medium text-white shadow-sm">
              <MedalIcon width={16} height={16} fill="white" />
              <span>By Reviews</span>
            </button>
            <button className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <BadgeIcon width={16} height={16} />
              <span>By Placements</span>
            </button>
            <button className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <FundingIcon width={16} height={16} />
              <span>By Fees</span>
            </button>
            <button className="flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2E4E8] px-4 py-2 text-sm text-[#767E92]">
              <ShieldIcon width={16} height={16} />
              <span>Featured</span>
            </button>
          </div>

          {/* Cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {colleges?.map((college) => (
              <CollegeCard
                college={college}
                key={college._id}
              />
            ))}
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
