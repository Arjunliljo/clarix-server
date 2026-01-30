import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import PlacementTrendsCard from "./components/PlacementTrendsCard";
import PlacementStatCard from "./components/PlacementStatCard";
import { type InternshipStat } from "./components/PlacementRightBottomCard";
import PlacementRightBottomCard from "./components/PlacementRightBottomCard";
import GridWrapper from "@/components/Ui/GridWrapper";
import { ALUMNI_SUCCESS_STORIES_STATS, INTERNSHIP_OPPORTUNITIES_STATS, PLACEMENT_TRENDS_STATS } from "@/app/utilities/DummyData";

export default function PlacementSection({ college }: any) {
  return (
    <ContentWrapper>
      <div className="flex flex-col gap-4">
        <SectionHeading title="Placements" />
        <SectionDescription className="max-w-[24rem]">
          Get a transparent view of salaries, recruiters, placement rates, and
          career outcomes based on verified college data and real student
          experiences.
        </SectionDescription>
      </div>

      <GridWrapper colsDesktop={2} className="gap-2">
        <div className="mt-8">
          <PlacementTrendsCard stats={college?.placementTrends} />
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <div className="flex gap-2">
            <PlacementStatCard
              label="Average Package"
              value={college?.averageSalary}
              className="flex-1"
            />
            <PlacementStatCard
              label="Highest Package"
              value={college?.highestSalary}
              className="flex-1"
            />
            <PlacementStatCard
              label="Placement Rate"
              value={college?.placementPercentage}
              className="flex-1"
            />
          </div>

          <div className="mt-2 flex flex-col gap-4 flex-1 justify-end">
            <PlacementRightBottomCard
              title="Internship Opportunities"
              stats={INTERNSHIP_OPPORTUNITIES_STATS as InternshipStat[]}
            />
            <PlacementRightBottomCard
              title="Alumni Success Stories"
              stats={ALUMNI_SUCCESS_STORIES_STATS as InternshipStat[]}
            />
          </div>
        </div>
      </GridWrapper>
    </ContentWrapper>
  );
}
