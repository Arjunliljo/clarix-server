"use client";

import { useState } from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import ExamsList from "./components/ExamsList";
import FAQ from "@/app/components/common/FAQ";
import { examsFaqsData } from "@/app/utilities/DummyData";
import { useExams } from "@/hooks/exam/useExams";
import { useSavedItems } from "@/hooks/useSavedItems";
import Loader from "@/components/common/Loader";

export default function ExamsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  const { data: examsData, isLoading } = useExams(currentPage, cardsPerPage);

  const exams = examsData?.data?.exams || [];
  const totalPages = examsData?.data?.pagination?.totalPages || 0;

  const { savedItems, toggleSavedItem } = useSavedItems();

  const mappedExams = exams.map((exam) => ({
    id: exam._id,
    title: exam.shortName,
    subtitle: exam.fullName,
    status: (exam.isActive ? "open" : "closing-soon") as "open" | "closing-soon",
    eligibility: Array.isArray(exam.qualificationRequired) ? exam.qualificationRequired.join(", ") : exam.qualificationRequired,
    collegeCount: exam.collegesAccepting,
    registrationDate: new Date(exam.registrationDate).toLocaleDateString(),
    examDate: new Date(exam.examDate).toLocaleDateString(),
    resultsDate: new Date(exam.resultPublishDate).toLocaleDateString(),
    description: exam.description,
    isBookmarked: savedItems.exams?.some((e: any) => e._id === exam._id),
  }));

  return (
    <section className="py-6 md:py-10 min-h-screen">
      <ContentWrapper className="flex flex-col gap-6 md:gap-10">
        {isLoading ? (
          <Loader fullPage label="Loading exams..." />
        ) : (
          <ExamsList
            exams={mappedExams}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            onViewDetails={(examId) => {
              console.log("View details for exam:", examId);
            }}
            onApplicationProcess={(examId) => {
              console.log("Application process for exam:", examId);
            }}
            onExamPattern={(examId) => {
              console.log("Exam pattern for exam:", examId);
            }}
            onPreparationTips={(examId) => {
              console.log("Preparation tips for exam:", examId);
            }}
            onResults={(examId) => {
              console.log("Results for exam:", examId);
            }}
            onApplyNow={(examId) => {
              console.log("Apply now for exam:", examId);
            }}
            onBookmark={(examId) => {
              toggleSavedItem({ itemId: examId as string, itemType: "exams" });
            }}
          />
        )}
        <FAQ questions={examsFaqsData} />
      </ContentWrapper>
    </section>
  );
}
