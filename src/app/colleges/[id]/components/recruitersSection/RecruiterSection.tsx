import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import RecruitersCard from "./components/RecruitersCard";
import GridWrapper from "@/components/Ui/GridWrapper";
import { Button } from "@/components/common/Button";
import { ChevronDownIcon } from "@/components/common/Icons";

export default function RecruiterSection() {
  return (
    <div className="py-[2rem] mt-10">
      <ContentWrapper className="flex flex-col items-center justify-center">
        <div className="flex flex-col justify-center items-center gap-4">
          <SectionHeading title="Top Recruiters" />
          <SectionDescription className="max-w-[24rem]">
            Meet the brands that turn classroom learning into real careers.
          </SectionDescription>
        </div>
        <div className="px-[6rem]">
          <GridWrapper colsDesktop={4}>
            {Array.from({ length: 12 }).map((_, index) => (
              <RecruitersCard
                key={index}
                companyName="Netstager"
                jobRoles="Software Engineer, Analyst"
              />
            ))}
          </GridWrapper>
        </div>
        <Button
          variant="outline"
          className="w-fit flex items-center justify-center gap-2"
        >
          See More <ChevronDownIcon width={16} height={16} fill="black" />{" "}
        </Button>
      </ContentWrapper>
    </div>
  );
}
