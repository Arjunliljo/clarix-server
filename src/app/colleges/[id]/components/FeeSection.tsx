import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function FeeSection() {
  return (
    <div className="bg-[var(--background)] py-[2rem] mt-10">
      <ContentWrapper>
        <div className="flex flex-col gap-4">
        <SectionHeading title="Fees Structure" />
        <SectionDescription className="max-w-[24rem]">
          A complete breakdown of tuition, hostel charges, and other fees for
          transparent decision-making.
        </SectionDescription>
        </div>
      </ContentWrapper>
    </div>
  );
}
