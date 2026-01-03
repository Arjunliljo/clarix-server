"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { PlusIcon } from "@/components/common/Icons";
import Image from "next/image";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";

export default function EmptyExams() {
  const router = useRouter();

  const handleExploreExams = () => {
    router.push("/exams");
  };

  return (
    <div className="flex flex-col gap-[34px] items-center justify-center w-full py-16">
      {/* Illustration */}
      <div className="h-[220px] w-full max-w-[367px] shrink-0 flex items-center justify-center">
        <div className="w-full h-full rounded-[20px] flex items-center justify-center">
          <Image
            src="/Saveditems/EmptyExam.png"
            alt="Empty Exams Illustration"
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
            title="We couldn’t find exams for this combination"
            className="text-center font-normal"
          />
          <div className="w-full max-w-[20rem]"> 
          <SectionDescription className="text-center text-lg ">
          Different courses and colleges accept different exams.Let’s help you find the right one.
          </SectionDescription>
          </div>
        </div>

        {/* Explore Exams Button */}
        <Button
          variant="primary"
          size="md"
          onClick={handleExploreExams}
          className="rounded-[40px] px-[20px] py-[12px] flex items-center gap-[8px] shadow-none border border-[var(--primary-color)] bg-transparent !text-[var(--primary-color)] hover:bg-transparent hover:text-[var(--primary-color)] hover:border-[var(--primary-color)]"
        >
          <PlusIcon width={20} height={20} fill="var(--primary-color)" />
          Explore Exams
        </Button>
      </div>
    </div>
  );
}