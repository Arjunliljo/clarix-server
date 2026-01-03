"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PlusIcon } from "@/components/common/Icons";
import Image from "next/image";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";

export default function EmptyJobs() {
  const router = useRouter();

  const handleExploreJobs = () => {
    router.push("/jobs-internships");
  };

  return (
    <div className="flex flex-col gap-[34px] items-center justify-center w-full py-16">
      {/* Illustration */}
      <div className="h-[220px] w-full max-w-[367px] shrink-0 flex items-center justify-center">
        <div className="w-full h-full rounded-[20px] flex items-center justify-center">
          <Image
            src="/Saveditems/EmptyJobs.png"
            alt="Empty Jobs Illustration"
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
            title="No opportunities listed yet"
            className="text-center font-normal max-w-[25rem]"
          />
          <div className="w-full w-full">
            <SectionDescription className="text-center text-lg">
              There are no active jobs or internships matching your preferences
              right now.Update your profile to get better recommendations.
            </SectionDescription>
          </div>
        </div>

        {/* Explore Jobs Button */}
        <Button
          variant="primary"
          size="md"
          onClick={handleExploreJobs}
          className="rounded-[40px] px-[20px] py-[12px] flex items-center gap-[8px] shadow-none border border-[var(--primary-color)] bg-transparent !text-[var(--primary-color)] hover:bg-transparent hover:text-[var(--primary-color)] hover:border-[var(--primary-color)]"
        >
          <PlusIcon width={20} height={20} fill="var(--primary-color)" />
          Explore Jobs
        </Button>
      </div>
    </div>
  );
}
