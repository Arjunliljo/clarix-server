"use client";

import React from "react";
import JobCard from "@/components/common/Cards/JobCard";
import { Button } from "@/components/common/Button";
import { ChevronDownIcon } from "@/components/common/Icons";

export interface Job {
  id: number;
  title: string;
  company: string;
  logoUrl?: string;
  employmentType: string;
  salaryRange: string;
  location: string;
  postedTime: string;
}

interface JobsListProps {
  jobs: Job[];
  onJobClick?: (jobId: number) => void;
  onApply?: (jobId: number) => void;
  onLoadMore?: () => void;
}

export default function JobsList({
  jobs,
  onJobClick,
  onApply,
  onLoadMore,
}: JobsListProps) {
  return (
    <div className="flex flex-col gap-[60px]">
      {/* Header */}
      <div className="flex flex-col gap-[16px]">
        <h1 className="font-helvetica font-medium leading-[32px] md:leading-[48px] text-[#162447] text-[24px] md:text-[42px] tracking-[-0.96px] max-w-[629px]">
          Find Real Jobs & Internships That Kickstart Your Career #1
        </h1>
        <p className="text-[12px] md:text-[16px] leading-[20px] text-[#767e92]">
          Discover 500+ undergraduate, postgraduate, diploma and certification programs across Engineering, Medical, Management, Arts, Commerce, Law, IT, Design, Science and more.
        </p>
      </div>
      {/* Jobs List */}
      <div className="flex flex-col gap-3 md:gap-5">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            id={job.id}
            title={job.title}
            company={job.company}
            logoUrl={job.logoUrl}
            employmentType={job.employmentType}
            salaryRange={job.salaryRange}
            location={job.location}
            postedTime={job.postedTime}
            onViewDetails={() => onJobClick?.(job.id)}
            onApply={() => onApply?.(job.id)}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center">
        <Button
          variant="primary"
          size="md"
          onClick={onLoadMore}
          className="bg-[#513392] rounded-[60px] px-5 py-[10px] flex items-center gap-[10px] text-white hover:bg-[#3d2670] transition-colors"
        >
          <span className="font-poppins text-[16px] leading-[20px] text-white">
            Load More Jobs
          </span>
          <ChevronDownIcon width={18} height={18} fill="white" />
        </Button>
      </div>
    </div>
  );
}
