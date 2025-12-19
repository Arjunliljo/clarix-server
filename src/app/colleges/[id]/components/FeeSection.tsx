import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import InfoTable from "./InfoTable";
import {
  GraduationCapIcon,
  HostelIcon,
  CoffeeIcon,
  BookIcon,
  LabIcon,
  BallIcon,
} from "@/components/common/Icons";
import GridWrapper from "@/components/Ui/GridWrapper";
import Selector from "@/components/common/Selector";

const FEE_TIMELINE_ITEMS = [
  { label: "B.Tech (CSE)", date: "₹120,000", duration: "4 years" },
  { label: "BBA", date: "₹75,000", duration: "3 years" },
  { label: "B.Sc", date: "₹55,000", duration: "3 years" },
  { label: "MBA", date: "₹180,000", duration: "2 years" },
  { label: "M.Tech (CSE)", date: "₹140,000", duration: "2 years" },
  { label: "M.Sc", date: "₹65,000", duration: "2 years" },
];

const SCHOLARSHIP_ITEMS = [
  {
    label: "Merit Scholarship",
    date: "Top 10% students",
    duration: "Up to 50%",
  },
  {
    label: "Need-based Aid",
    date: "Family income < ₹3 LPA",
    duration: "Up to 100%",
  },
  {
    label: "Sports Quota",
    date: "State/National level",
    duration: "Up to 75%",
  },
  {
    label: "Girl Child Scholarship",
    date: "All female students",
    duration: "10%",
  },
  {
    label: "Artistic Excellence Grant",
    date: "Outstanding artistic talent",
    duration: "Up to 60%",
  },
  {
    label: "STEM Initiative Scholarship",
    date: "Pursuing STEM fields",
    duration: "Up to 30%",
  },
];

const ANNUAL_FEE_ITEMS = [
  {
    label: "Avg Annual Tuition",
    date: "₹2,50,000",
    icon: <GraduationCapIcon width={24} height={24} />,
  },
  {
    label: "Hostel Fees",
    date: "₹80,000",
    icon: <HostelIcon width={24} height={24} />,
  },
  {
    label: "Mess Charges",
    date: "₹30,000",
    icon: <CoffeeIcon width={24} height={24} />,
  },
  {
    label: "Library Fees",
    date: "₹5,000",
    icon: <BookIcon width={24} height={24} />,
  },
  {
    label: "Laboratory Fees",
    date: "₹15,000",
    icon: <LabIcon width={24} height={24} />,
  },
  {
    label: "Sports Fees",
    date: "₹10,000",
    icon: <BallIcon width={24} height={24} />,
  },
];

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

        <GridWrapper colsDesktop={2} className="gap-2">
          <div className="flex flex-col gap-2">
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

          <div>
            <InfoTable
              title="Annual Fee Breakdown"
              items={ANNUAL_FEE_ITEMS}
              footer={{ label: "Total Annual Cost", value: "₹4,00,000" }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Selector/>
          </div>
        </GridWrapper>
      </ContentWrapper>
    </div>
  );
}
