import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import InfoTable from "../common/InfoTable";
import GridWrapper from "@/components/Ui/GridWrapper";
import CostEstimator from "./components/CostEstimator";
import {
  ANNUAL_FEE_ITEMS,
  FEE_TIMELINE_ITEMS,
  SCHOLARSHIP_ITEMS,
} from "@/app/utilities/DummyData";

export default function FeeSection({ college }: any) {
  return (
    <div className="bg-[var(--background)] md:py-[2rem] py-2 mt-2 md:mt-10">
      <ContentWrapper>
        <div className="flex flex-col gap-4">
          <SectionHeading title="Fees Structure" />
          <SectionDescription className="max-w-[24rem]">
            A complete breakdown of tuition, hostel charges, and other fees for
            transparent decision-making.
          </SectionDescription>
        </div>

        <GridWrapper colsDesktop={2} className="gap-4">
          <div className="flex flex-col gap-4">
            <InfoTable
              title="Tuition Fee Breakdown"
              items={FEE_TIMELINE_ITEMS}
              showThreeColumns
              columnHeaders={["Course", "Annual Tuition Fee", "Duration"]}
            />

            <InfoTable
              title="Scholarships & Financial Aid"
              items={SCHOLARSHIP_ITEMS}
              showThreeColumns
              columnHeaders={["Scholarship Name", "Eligibility", "Coverage"]}
            />
          </div>

          <div className="flex flex-col gap-4">
            <InfoTable
              title="Annual Fee Breakdown"
              items={ANNUAL_FEE_ITEMS}
              footer={{ label: "Total Annual Cost", value: "₹4,00,000" }}
            />
            <CostEstimator />
          </div>
        </GridWrapper>
      </ContentWrapper>
    </div>
  );
}
