"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PlusIcon } from "@/components/common/Icons";
import Image from "next/image";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";

export default function EmptyScholarShip() {
  const router = useRouter();

  const handleExploreScholarships = () => {
    router.push("/scholarships");
  };

  return (
    <div className="flex flex-col gap-[34px] items-center justify-center w-full py-16">
      {/* Illustration */}
      <div className="h-[220px] w-full max-w-[367px] shrink-0 flex items-center justify-center">
        <div className="w-full h-full rounded-[20px] flex items-center justify-center">
          <Image
            src="/Saveditems/EmptyScholar.png"
            alt="Empty Scholarships Illustration"
            width={367}
            height={220}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="flex flex-col gap-[34px] items-center w-full">
        <div className="flex flex-col gap-[24px] items-center w-full max-w-[35rem]">
          <SectionHeading
            title="No scholarships found"
            className="text-center font-normal max-w-[30rem]"
          />
          <div className="w-full w-full">
            <SectionDescription className="text-center text-lg">
            We couldn’t find scholarships matching your current selection. Try adjusting your category, course, or income range.
            </SectionDescription>
          </div>
        </div>

        {/* Explore Scholarships Button */}
        <Button
          variant="primary"
          size="md"
          onClick={handleExploreScholarships}
          className="rounded-[40px] px-[20px] py-[12px] flex items-center gap-[8px] shadow-none border border-[var(--primary-color)] bg-transparent !text-[var(--primary-color)] hover:bg-transparent hover:text-[var(--primary-color)] hover:border-[var(--primary-color)]"
        >
          <PlusIcon width={20} height={20} fill="var(--primary-color)" />
          Explore Scholarships
        </Button>
      </div>
    </div>
  );
}