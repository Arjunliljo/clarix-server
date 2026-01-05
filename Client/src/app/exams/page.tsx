"use client";

import { useState } from "react";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import ExamsList from "./components/ExamsList";
import FAQ from "@/app/components/common/FAQ";
import { examsFaqsData } from "@/app/utilities/DummyData";

export default function ExamsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  // Sample exam data - replace with actual data from API/database
  const allExams = [
    {
      id: 1,
      title: "JEE Main",
      subtitle: "Joint Entrance Examination Main Registration Open",
      status: "closing-soon" as const,
      eligibility: "12th Pass / Appearing Students",
      collegeCount: 200,
      registrationDate: "15 March 2025",
      examDate: "3 jun 2025",
      resultsDate: "31May 2025",
      description:
        "JEE Main is the national level undergraduate engineering entrance exam. This exam is acceptable for the admission in various B.Tech/B.E Programs.",
    },
    {
      id: 2,
      title: "NEET UG 2025",
      subtitle: "National Eligibility cum Entrance Test Registration Open",
      status: "open" as const,
      eligibility: "12th Pass / Appearing Students",
      collegeCount: 250,
      registrationDate: "15 March 2025",
      examDate: "3 jun 2025",
      resultsDate: "31May 2025",
      description:
        "NEET UG is the national level medical entrance exam for admission to MBBS, BDS, and other medical courses in India.",
    },
    {
      id: 3,
      title: "CAT",
      subtitle: "Common Admission Test Registration Open",
      status: "open" as const,
      eligibility: "Graduate / Final Year Students",
      collegeCount: 150,
      registrationDate: "1 August 2025",
      examDate: "24 November 2025",
      resultsDate: "15 January 2026",
      description:
        "CAT is the national level entrance exam for admission to MBA programs in IIMs and other top B-schools in India.",
    },
    {
      id: 4,
      title: "CUET",
      subtitle: "Common University Entrance Test Registration Open",
      status: "open" as const,
      eligibility: "12th Pass / Appearing Students",
      collegeCount: 300,
      registrationDate: "1 February 2025",
      examDate: "15 May 2025",
      resultsDate: "30 June 2025",
      description:
        "CUET is the national level entrance exam for admission to undergraduate programs in central universities across India.",
    },
    {
      id: 5,
      title: "GATE",
      subtitle: "Graduate Aptitude Test in Engineering Registration Open",
      status: "closing-soon" as const,
      eligibility: "B.Tech / M.Sc / Final Year Students",
      collegeCount: 180,
      registrationDate: "30 August 2025",
      examDate: "8 February 2026",
      resultsDate: "16 March 2026",
      description:
        "GATE is the national level entrance exam for admission to M.Tech programs and for PSU recruitment in engineering fields.",
    },
    {
      id: 6,
      title: "CLAT",
      subtitle: "Common Law Admission Test Registration Open",
      status: "open" as const,
      eligibility: "12th Pass / Appearing Students",
      collegeCount: 120,
      registrationDate: "1 January 2025",
      examDate: "18 May 2025",
      resultsDate: "10 June 2025",
      description:
        "CLAT is the national level entrance exam for admission to undergraduate and postgraduate law programs in NLUs and other law colleges.",
    },
    {
      id: 7,
      title: "NIFT",
      subtitle: "National Institute of Fashion Technology Entrance Exam",
      status: "open" as const,
      eligibility: "12th Pass / Appearing Students",
      collegeCount: 18,
      registrationDate: "1 December 2024",
      examDate: "10 February 2025",
      resultsDate: "15 April 2025",
      description:
        "NIFT entrance exam is conducted for admission to undergraduate and postgraduate programs in fashion design, technology, and management.",
    },
    {
      id: 8,
      title: "JEE Advanced",
      subtitle: "Joint Entrance Examination Advanced Registration Open",
      status: "open" as const,
      eligibility: "JEE Main Qualified Students",
      collegeCount: 23,
      registrationDate: "1 May 2025",
      examDate: "1 June 2025",
      resultsDate: "18 June 2025",
      description:
        "JEE Advanced is the second stage of JEE for admission to IITs. Only top 2.5 lakh JEE Main qualifiers are eligible.",
    },
    {
      id: 9,
      title: "UPSC",
      subtitle: "Union Public Service Commission Civil Services Exam",
      status: "open" as const,
      eligibility: "Graduate / Final Year Students",
      collegeCount: 0,
      registrationDate: "14 February 2025",
      examDate: "26 May 2025",
      resultsDate: "16 August 2025",
      description:
        "UPSC CSE is the national level exam for recruitment to various civil services including IAS, IPS, IFS, and other Group A services.",
    },
    {
      id: 10,
      title: "SSC CGL",
      subtitle: "Staff Selection Commission Combined Graduate Level",
      status: "open" as const,
      eligibility: "Graduate",
      collegeCount: 0,
      registrationDate: "1 April 2025",
      examDate: "1 July 2025",
      resultsDate: "15 September 2025",
      description:
        "SSC CGL is the national level exam for recruitment to various Group B and Group C posts in government departments and ministries.",
    },
    {
      id: 11,
      title: "XAT",
      subtitle: "Xavier Aptitude Test Registration Open",
      status: "closing-soon" as const,
      eligibility: "Graduate / Final Year Students",
      collegeCount: 50,
      registrationDate: "15 July 2025",
      examDate: "5 January 2026",
      resultsDate: "31 January 2026",
      description:
        "XAT is conducted by XLRI for admission to MBA programs in XLRI and other participating B-schools across India.",
    },
    {
      id: 12,
      title: "MAT",
      subtitle: "Management Aptitude Test Registration Open",
      status: "open" as const,
      eligibility: "Graduate / Final Year Students",
      collegeCount: 200,
      registrationDate: "1 January 2025",
      examDate: "15 February 2025",
      resultsDate: "1 March 2025",
      description:
        "MAT is a national level entrance exam for admission to MBA programs in various B-schools across India. Conducted multiple times a year.",
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allExams.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const currentExams = allExams.slice(startIndex, endIndex);

  return (
    <section className="py-10 min-h-screen">
      <ContentWrapper className="flex flex-col gap-10">
        <ExamsList
          exams={currentExams}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onViewDetails={(examId) => {
            // Handle view details
            console.log("View details for exam:", examId);
          }}
          onApplicationProcess={(examId) => {
            // Handle application process
            console.log("Application process for exam:", examId);
          }}
          onExamPattern={(examId) => {
            // Handle exam pattern
            console.log("Exam pattern for exam:", examId);
          }}
          onPreparationTips={(examId) => {
            // Handle preparation tips
            console.log("Preparation tips for exam:", examId);
          }}
          onResults={(examId) => {
            // Handle results
            console.log("Results for exam:", examId);
          }}
          onApplyNow={(examId) => {
            // Handle apply now
            console.log("Apply now for exam:", examId);
          }}
        />
        <FAQ questions={examsFaqsData} />
      </ContentWrapper>
    </section>
  );
}
