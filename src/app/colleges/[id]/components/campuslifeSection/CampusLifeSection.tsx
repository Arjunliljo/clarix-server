import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import CampusLifeCard from "./components/CampusLifeCard";

export default function CampusLifeSection() {
  return (
    <div className="bg-[var(--background)] py-[2rem] ">
      <ContentWrapper>
        <div className="flex flex-col  gap-4">
          <SectionHeading title="Campus Life" />
          <SectionDescription className="max-w-[26rem]">
            Experience the energy, culture, and everyday life on campus.
          </SectionDescription>
        </div>
        <GridWrapper colsDesktop={4}>
          {Array.from({ length: 4 }).map((_, index) => (
            <CampusLifeCard
              key={index}
              title="Campus Life"
              count={100}
              pills={["Campus Life", "Campus Life", "Campus Life"]}
              description="Experience the energy, culture, and everyday life on campus."
              imageUrl="/dummyCardImage.png"
            />
          ))}
        </GridWrapper>
      </ContentWrapper>
    </div>
  );
}
