"use client";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import CareerCard from "@/components/common/Cards/careerCard";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { useRouter } from "next/navigation";
import { useJobs } from "@/hooks/job/useJobs";

const centralCareerImage = "dummyImg/doc.jpg";
const bottomCareerImage = "dummyImg/healthcard.png";
const topCareerImage = "dummyImg/friend.png";
const companiesStrip = "dummyImg/googlebanner.svg";
const companiesStrip2 = "dummyImg/amazon.svg";
const companiesStrip3 = "dummyImg/fedex.png";
const companiesStrip4 = "dummyImg/googlebanner.svg";
const companiesStrip5 = "dummyImg/amazon.svg";
const companiesStrip6 = "dummyImg/fedex.png";
const accentZigzag = "/zigzag.svg";

export default function CareerHub() {
  const router = useRouter();
  const { jobs, isLoading, isError } = useJobs({
    limit: 2,
    status: "active",
    sortBy: "createdAt",
    order: "desc",
  });

  // Map API job data to CareerCard props
  const jobCards = jobs.map((job) => ({
    id: job._id,
    title: job.jobTitle,
    company: job.companyName,
    employmentType: job.jobType === "Full Time" ? "Full-time" : job.jobType,
    workMode: job.location?.toLowerCase().includes("remote")
      ? "Remote"
      : "On-site",
  }));

  return (
    <section className="w-full bg-gradient-to-br from-[#060b2e] via-[#20135f] to-[#5b2bbd] py-4 sm:py-16 ">
      <ContentWrapper className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between px-4 md:px-10">
        {/* Left: Heading, description, CTA, and job cards */}
        <div className="flex-1 space-y-8 text-white w-full">
          {/* Small pill label */}
          <div className="inline-flex items-center rounded-full border border-white/40 px-4 py-2">
            <span className="font-poppins text-[14px] leading-[20px]">
              Career Hub
            </span>
          </div>

          {/* Main heading */}
          <div className="">
            <SectionHeading
              title="Kick-start Your Career with Verified Opportunities"
              className="text-[32px] leading-[40px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px] text-[#faf9f6]"
              style={{
                color: "#faf9f6",
              }}
            />
          </div>

          {/* Description + CTA */}
          <div className="mt-4 flex flex-col gap-6 ">
            <SectionDescription className="text-[rgba(255,255,255,0.8)]">
              Explore internships, part-time roles, and graduate jobs curated
              from verified colleges and recruiters.
            </SectionDescription>
          </div>
          <Button
            variant="secondaryRound"
            size="md"
            className="mt-2 flex items-center gap-2 rounded-[30px] bg-white px-6 py-[10px] font-poppins text-[16px] leading-[20px] !text-[#162447]"
            onClick={() => router.push("/jobs-internships")}
          >
            View All Opportunities
            <ArrowRightIcon width={24} height={24} fill="#162447" />
          </Button>

          {/* Job cards */}
          <div className="mt-6 space-y-4">
            {isLoading ? (
              <div className="text-white/80">Loading jobs...</div>
            ) : isError ? (
              <div className="text-white/80">Failed to load jobs. Please try again later.</div>
            ) : jobCards.length === 0 ? (
              <div className="text-white/80">No jobs available at the moment.</div>
            ) : (
              jobCards.map((job) => (
                <CareerCard
                  key={job.id}
                  title={job.title}
                  company={job.company}
                  employmentType={job.employmentType}
                  workMode={job.workMode}
                  jobId={job.id}
                />
              ))
            )}
          </div>
        </div>

        {/* Right: Career imagery collage */}
        <div className="relative flex-1">
          <div className="relative mx-auto grid max-w-[520px] gap-4 grid-cols-2 md:gap-6">
            {/* Left column: bottom career image + recruiters */}
            <div className="flex min-h-[540px] flex-col justify-end gap-4 md:gap-6">
              <div className="h-[220px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={bottomCareerImage}
                    alt="Healthcare professional"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4">
                <div className="w-full rounded-[12px] border border-white/20 bg-white/80 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 ">
                    <img
                      src={companiesStrip}
                      alt="Top recruiters group 1"
                      className="h-6 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip2}
                      alt="Top recruiters group 2"
                      className="h-5 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip3}
                      alt="Top recruiters group 3"
                      className="h-4 w-auto object-contain"
                    />
                  </div>{" "}
                  <div className="flex flex-wrap items-center justify-between gap-3 ">
                    <img
                      src={companiesStrip4}
                      alt="Top recruiters group 1"
                      className="h-6 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip5}
                      alt="Top recruiters group 2"
                      className="h-5 w-auto object-contain"
                    />
                    <img
                      src={companiesStrip6}
                      alt="Top recruiters group 3"
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                </div>
                <img
                  src={accentZigzag}
                  alt=""
                  className="h-[60px] w-auto max-w-full object-contain"
                />
              </div>
            </div>

            {/* Right column: top + central images */}
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="h-[190px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={topCareerImage}
                    alt="Students collaborating"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="h-[320px] rounded-[12px] border border-white/20 bg-white/10 p-[6px] backdrop-blur-sm">
                <div className="h-full w-full overflow-hidden rounded-[10px]">
                  <img
                    src={centralCareerImage}
                    alt="Professional at work"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
