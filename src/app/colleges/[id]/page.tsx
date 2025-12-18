import { Button } from "@/components/common/Button";
import SectionHeading from "@/components/common/Section/SectionHeading";
import HeroSection from "./components/HeroSection";
import NavigationTabs from "./components/NavigationTabs";
import OverviewAndPlacementSection from "./components/OverviewAndPlacementSection";
import SectionDescription from "@/components/common/Section/SectionDescription";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import CourseCard from "@/components/common/Cards/CourseCard";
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

export default function CollegeDetailsPage() {
  return (
    <div className="bg-[#FDFDFD] px-5 xl:px-2 w-full">
      <HeroSection />
      <NavigationTabs />
      <OverviewAndPlacementSection />
      <ContentWrapper>
        <SectionHeading title="Courses Offered" />
        <SectionDescription className="max-w-[24rem]">
          {" "}
          Discover programs built to shape your future — compare outcomes, fees,
          and opportunities.
        </SectionDescription>

        <div className="my-8 flex flex-col gap-[4rem] md:flex-row md:items-start md:justify-start">
          <div className="flex flex-col gap-4">
            <h3 className="text-[24px] leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
              Degree Level
            </h3>

            <div className="flex flex-wrap gap-[14px] items-center">
              {DEGREE_LEVELS.map((level) => (
                <Button
                  key={level.label}
                  variant={level.variant}
                  size="md"
                  className="rounded-[50px] px-[26px] py-[15px] text-[16px] leading-5"
                >
                  {level.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 ">
            <h3 className="text-[24px] leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
              Stream
            </h3>

            <div className="flex flex-wrap gap-[14px] items-center">
              {STREAM_OPTIONS.map((stream) => (
                <Button
                  key={stream.label}
                  variant={stream.variant}
                  size="md"
                  className="rounded-[50px] px-[26px] py-[15px] text-[16px] leading-5"
                >
                  {stream.label}
                </Button>
              ))}
            </div>

          </div>
        </div>
        <GridWrapper colsDesktop={4}>
          {Array.from({ length: 6 }).map((_, index) => (
            <CourseCard key={index} />
          ))}
        </GridWrapper>
      </ContentWrapper>
    </div>
  );
}
