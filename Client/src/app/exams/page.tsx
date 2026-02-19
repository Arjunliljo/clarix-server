"use client";

import { useState } from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import ExamsList from "./components/ExamsList";
import FAQ from "@/app/components/common/FAQ";
import { examsFaqsData } from "@/app/utilities/DummyData";
import { useExams } from "@/hooks/exam/useExams";
import { Loader2 } from "lucide-react";

export default function ExamsPage() { 
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  const { data: examsData, isLoading } = useExams(currentPage, cardsPerPage);

  const exams = examsData?.data?.exams || [];
  const totalPages = examsData?.data?.pagination?.totalPages || 0;

  console.log(exams, "examsasdsadsa");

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
  }));

  return (
    <section className="py-10 min-h-screen">
      <ContentWrapper className="flex flex-col gap-10">
        {isLoading ? (
          <div className="flex justify-center items-center h-[400px]">
            <Loader2 className="w-10 h-10 animate-spin text-[#513392]" />
          </div>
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
          />
        )}
        <FAQ questions={examsFaqsData} />
      </ContentWrapper>
    </section>
  );
}
