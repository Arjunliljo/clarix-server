"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PlusIcon } from "@/components/common/Icons";
import Image from "next/image";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";

export default function EmptyCourses() {
  const router = useRouter();

  const handleExploreCourses = () => {
    router.push("/courses");
  };

  return (
    <div className="flex flex-col gap-[34px] items-center justify-center w-full py-16">
      {/* Illustration */}
      <div className="h-[220px] w-full max-w-[367px] shrink-0 flex items-center justify-center">
        <div className="w-full h-full rounded-[20px] flex items-center justify-center">
          <Image
            src="/Saveditems/EmptyCourses.png"
            alt="Empty Courses Illustration"
            width={367}
            height={220}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="flex flex-col gap-[34px] items-center w-full">
        <div className="flex flex-col gap-[24px] items-center w-full max-w-[400px]">
          <SectionHeading
            title="Your course shortlist is empty"
            className="text-center font-normal"
          />

          <SectionDescription className="text-center text-lg">
            Save courses you're interested in to compare programs, eligibility,
            and career paths all in one place.
          </SectionDescription>
        </div>

        {/* Explore Courses Button */}
        <Button
          variant="primary"
          size="md"
          onClick={handleExploreCourses}
          className="rounded-[40px] px-[20px] py-[12px] flex items-center gap-[8px] shadow-none border border-[var(--primary-color)] bg-transparent !text-[var(--primary-color)] hover:bg-transparent hover:text-[var(--primary-color)] hover:border-[var(--primary-color)]"
        >
          <PlusIcon width={20} height={20} fill="var(--primary-color)" />
          Explore Courses
        </Button>
      </div>
    </div>
  );
}