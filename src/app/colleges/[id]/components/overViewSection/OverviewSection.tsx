import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import PlacementStatisticsCard from "../placementSection/components/PlacementStaticsCard";

type KeyHighlight = {
  label: string;
  value: string;
};

const KEY_HIGHLIGHTS: KeyHighlight[] = [
  { label: "Founded", value: "1949" },
  { label: "Affiliated University", value: "Mumbai University" },
  { label: "Students", value: "8,500+" },
  { label: "Accreditation", value: "NAAC A+ | NBA" },
  { label: "Type", value: "Private" },
  { label: "Campus Size", value: "85 Acres" },
];

export default function OverviewSection() {
  return (
    <ContentWrapper>
      <GridWrapper colsDesktop={2} className="gap-10 items-start ">
        <div className="justify-self-start flex flex-col gap-6 h-full justify-center">
          <SectionHeading title="Overview" />
          <SectionDescription className="max-w-[26rem]">
            At MIT Mumbai, we blend academic rigor with real-world experience.
            Our mission is to nurture innovation, leadership, and a spirit of
            inquiry among students through industry-relevant education and
            value-driven learning.
          </SectionDescription>

          <div className="flex flex-col gap-[22px]">
            <h3 className="text-[24px] leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
              Key Highlights
            </h3>

            <div className="flex flex-wrap gap-[18px] text-[16px] leading-5">
              {KEY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-[13px] items-start"
                >
                  <p className="text-[16px] tracking-[-0.28px] text-[var(--text-sub)]">
                    {item.label}
                  </p>
                  <p className="text-[16px] tracking-[-0.32px] text-[var(--text-headline)] font-medium font-helvetica">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="justify-self-end">
          <PlacementStatisticsCard />
        </div>
      </GridWrapper>
    </ContentWrapper>
  );
}
