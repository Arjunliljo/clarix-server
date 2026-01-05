import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import CampusLifeCard from "./components/CampusLifeCard";
import { CAMPUS_LIFE_DATA } from "@/app/utilities/DummyData";



export default function CampusLifeSection() {
  return (
    <div className="bg-[var(--background)] py-[2rem] ">
      <ContentWrapper>
        <div className="flex flex-col  gap-4 mb-10">
          <SectionHeading title="Campus Life" />
          <SectionDescription className="max-w-[26rem]">
            Experience the energy, culture, and everyday life on campus.
          </SectionDescription>
        </div>
        <GridWrapper colsDesktop={3}>
          {CAMPUS_LIFE_DATA.map((item, index) => (
            <CampusLifeCard
              key={index}
              title={item.title}
              count={item.count}
              pills={item.pills}
              description={item.description}
            />
          ))}
        </GridWrapper>
      </ContentWrapper>
    </div>
  );
}
