"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PlusIcon } from "@/components/common/Icons";
import Image from "next/image";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";

export default function EmptyCollege() {
  const router = useRouter();

  const handleExploreColleges = () => {
    router.push("/colleges");
  };

  return (
    <div className="flex flex-col gap-[34px] items-center justify-center w-full py-16">
      {/* Illustration */}
      <div className="h-[220px] w-full max-w-[367px] shrink-0 flex items-center justify-center">
        <div className="w-full h-full  rounded-[20px] flex items-center justify-center">
          <Image
            src="/Saveditems/EmptyCollege.png"
            alt="Empty College Illustration"
            width={367}
            height={220}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="flex flex-col gap-[34px] items-center w-full">
        <div className="flex flex-col gap-[24px] items-center w-full max-w-[400px] ">
          <SectionHeading
            title="Your college shortlist is empty"
            className="text-center font-normal"
          />

          <SectionDescription className="text-center text-lg">
            Compare colleges, track admissions, and revisit your favorites
            easily by saving them here.
          </SectionDescription>
        </div>

        {/* Explore Colleges Button */}
        <Button
          variant="primary"
          size="md"
          onClick={handleExploreColleges}
          className="rounded-[40px] px-[20px] py-[12px] flex items-center gap-[8px] shadow-none border border-[var(--primary-color)] bg-transparent !text-[var(--primary-color)] hover:bg-transparent hover:text-[var(--primary-color)] hover:border-[var(--primary-color)]"
        >
          <PlusIcon width={20} height={20} fill="var(--primary-color)" />
          Explore Colleges
        </Button>
      </div>
    </div>
  );
}
