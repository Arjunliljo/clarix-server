"use client";

import ExamCardDetailed from "@/components/common/Cards/ExamCardDetailed";
import Pagination from "@/components/Ui/Pagination";
import { useCmsExamPage } from "@/hooks/cms/useCmsExamPage";

interface Exam {
  id: string | number;
  title: string;
  subtitle: string;
  status: "open" | "closing-soon";
  eligibility: string;
  collegeCount: number;
  registrationDate: string;
  examDate: string;
  resultsDate: string;
  description: string;
  isBookmarked?: boolean;
}

interface ExamsListProps {
  exams: Exam[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onViewDetails?: (examId: string | number) => void;
  onApplicationProcess?: (examId: string | number) => void;
  onExamPattern?: (examId: string | number) => void;
  onPreparationTips?: (examId: string | number) => void;
  onResults?: (examId: string | number) => void;
  onApplyNow?: (examId: string | number) => void;
  onBookmark?: (examId: string | number) => void;
}



export default function ExamsList({
  exams,
  currentPage,
  totalPages,
  onPageChange,
  onViewDetails,
  onApplicationProcess,
  onExamPattern,
  onPreparationTips,
  onResults,
  onApplyNow,
  onBookmark,
}: ExamsListProps) {
  const { heroSection } = useCmsExamPage();

  const title = heroSection?.primaryHeadline;
  const description = heroSection?.subHeadline;

  return (
    <>
      {/* Header Section */}
      {heroSection?.enabled !== false && (
        <div className="flex flex-col gap-4 md:gap-[30px] items-start">
          <h1 className="font-helvetica font-medium leading-[30px] md:leading-[40px] lg:leading-[48px] text-[#162447] text-[20px] md:text-[32px] lg:text-[48px] tracking-[-0.96px] max-w-[638px]">
            {title}
          </h1>
          <div className="font-poppins leading-5 text-[#767e92] text-[13px] md:text-[16px] lg:text-[16px] max-w-[567px]">
            <p className="mb-0">
              {description}
            </p>
          </div>
        </div>
      )}

      {/* Exams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[14px] w-full">
        {exams.map((exam) => (
          <ExamCardDetailed
            key={exam.id}
            id={exam.id}
            title={exam.title}
            subtitle={exam.subtitle}
            status={exam.status}
            eligibility={exam.eligibility}
            collegeCount={exam.collegeCount}
            registrationDate={exam.registrationDate}
            examDate={exam.examDate}
            resultsDate={exam.resultsDate}
            description={exam.description}
            isBookmarked={exam.isBookmarked}
            onViewDetails={() => {
              onViewDetails?.(exam.id);
            }}
            onApplicationProcess={() => {
              onApplicationProcess?.(exam.id);
            }}
            onExamPattern={() => {
              onExamPattern?.(exam.id);
            }}
            onPreparationTips={() => {
              onPreparationTips?.(exam.id);
            }}
            onResults={() => {
              onViewDetails?.(exam.id);
            }}
            onApplyNow={() => {
              onApplyNow?.(exam.id);
            }}
            onBookmark={() => {
              onBookmark?.(exam.id);
            }}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center w-full">
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      </div>
    </>
  );
}
