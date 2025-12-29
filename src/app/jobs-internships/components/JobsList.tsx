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
      <h1 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[40px] sm:text-[48px] tracking-[-0.96px] max-w-[629px]">
        Find Real Jobs & Internships That Kickstart Your Career #1
      </h1>

      {/* Jobs List */}
      <div className="flex flex-col gap-5">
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
