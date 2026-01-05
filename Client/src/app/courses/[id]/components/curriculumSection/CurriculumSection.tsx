"use client";

import ContentWrapper from "@/components/Ui/ContentWrapper";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import Accordion from "@/components/common/Accordion/Accordion";

type Semester = {
  id: number;
  code: string;
  label: string;
  title?: string;
  subjects?: string[];
};

const semesters: Semester[] = [
  {
    id: 1,
    code: "A",
    label: "Semester 1",
    title: "Advanced Computing Techniques",
    subjects: [
      "Introduction to Programming",
      "Mathematics",
      "Digital Electronics",
      "Engineering Physics / Chemistry",
      "Communication Skills",
    ],
  },
  { id: 2, code: "B", label: "Semester 2" },
  { id: 3, code: "C", label: "Semester 3" },
  { id: 4, code: "D", label: "Semester 4" },
  { id: 5, code: "E", label: "Semester 5" },
  { id: 6, code: "F", label: "Semester 6" },
  { id: 7, code: "G", label: "Semester 7" },
  { id: 8, code: "H", label: "Semester 8" },
];

export default function CurriculumSection() {
  const accordionItems = semesters.map((semester) => {
    const hasDetails = !!semester.title && !!semester.subjects?.length;

    return {
      id: semester.id,
      header: (
        <>
          <div className="flex h-8 w-8 items-center justify-center rounded-[20px] bg-[#513392]">
            <span className="font-poppins text-[14px] leading-[20px] text-white">
              {semester.code}
            </span>
          </div>
          <p className="font-helvetica font-medium text-[18px] md:text-[20px] leading-[28px] tracking-[-0.48px] text-[#162447]">
            {semester.label}
          </p>
        </>
      ),
      content: hasDetails ? (
        <>
          <h3 className="font-helvetica font-medium text-[18px] md:text-[20px] leading-[28px] tracking-[-0.4px] text-[#162447] mb-3">
            {semester.title}
          </h3>
          <ul className="flex flex-col gap-2">
            {semester.subjects!.map((subject) => (
              <li
                key={subject}
                className="flex items-center gap-3 font-poppins text-[14px] md:text-[16px] leading-[20px] text-[#767e92]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#513392]" />
                <span>{subject}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="font-poppins text-[14px] md:text-[16px] leading-[20px] text-[#767e92]">
          Curriculum details coming soon...
        </p>
      ),
      disabled: !hasDetails,
    };
  });

  return (
    <section className="w-full bg-[#f6f7ff] py-16">
      <ContentWrapper className="flex flex-col items-center gap-10">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <SectionHeading title="Course Curriculum & Syllabus" />
          <SectionDescription>
            Curriculum is updated every year based on industry feedback
          </SectionDescription>
        </div>

        {/* Semesters List */}
        <div className="w-full max-w-[949px]">
          <Accordion
            items={accordionItems}
            allowMultiple={true}
            defaultExpanded={[1]}
          />
        </div>
      </ContentWrapper>
    </section>
  );
}
