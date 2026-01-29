import { Button } from "@/components/common/Button";
import CourseCard from "@/components/common/Cards/CourseCard";
import SectionDescription from "@/components/common/Section/SectionDescription";

import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";

type DegreeLevel = {
  label: string;
  variant: "primary" | "outline";
};

type StreamOption = {
  label: string;
  variant: "primary" | "outline";
};

const DEGREE_LEVELS: DegreeLevel[] = [
  { label: "UG", variant: "primary" },
  { label: "PG", variant: "outline" },
  { label: "Diploma", variant: "outline" },
];

const STREAM_OPTIONS: StreamOption[] = [
  { label: "Engineering", variant: "primary" },
  { label: "Management", variant: "outline" },
  { label: "Design", variant: "outline" },
];

export default function CourseSection({ college }: any) {
  return (
    <div className="bg-[var(--background)] py-2 md:py-[2rem]">
      <ContentWrapper>
        <div className="flex flex-col gap-2 md:gap-4">
          <SectionHeading title="Courses Offered" />
          <SectionDescription className="max-w-[24rem]">
            {" "}
            Discover programs built to shape your future — compare outcomes,
            fees, and opportunities.
          </SectionDescription>

          <div className=" flex flex-col gap-4 md:gap-[4rem] md:flex-row md:items-start md:justify-start">
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-[18px] md:text-[24px] leading-[22px] md:leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
                Degree Level
              </h3>

              <div className="flex flex-wrap gap-[14px] items-center">
                {DEGREE_LEVELS.map((level) => (
                  <Button
                    key={level.label}
                    variant={level.variant}
                    size="md"
                    className="rounded-[50px] text-[12px] md:text-[16px]"
                  >
                    {level.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4 ">
              <h3 className="text-[18px] md:text-[24px] leading-[22px] md:leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
                Stream
              </h3>

              <div className="flex flex-wrap gap-[14px] items-center">
                {STREAM_OPTIONS.map((stream) => (
                  <Button
                    key={stream.label}
                    variant={stream.variant}
                    size="md"
                    className="rounded-[50px]  text-[12px] md:text-[16px]"
                  >
                    {stream.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>

      <div>
        <ContentWrapper>
          <div className="-mx-4 md:hidden ">
            <div className="flex gap-3 overflow-x-auto px-4 pb-2">
              {college?.courses?.map((course: any) => (
                <div key={course?._id} className="min-w-[260px] max-w-[280px]">
                  <CourseCard key={course?._id} course={course} />
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <GridWrapper colsDesktop={4} className="gap-[14px]">
              {college?.courses?.map((course: any) => (
                <CourseCard key={course?._id} course={course} />
              ))}
            </GridWrapper>
          </div>
        </ContentWrapper>
      </div>
    </div>
  );
}
