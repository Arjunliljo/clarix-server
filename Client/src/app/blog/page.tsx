"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import BlogHero from "./components/BlogHero";
import FeaturedBlogSection from "./components/FeaturedBlogSection";
import LatestArticlesSection from "./components/LatestArticlesSection";
import Pagination from "@/components/Ui/Pagination";

export default function BlogPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 8;

  // Featured blog data
  const featuredBlog = {
    id: 1,
    imageUrl: "/dummyimg/blogcard.png",
    category: "Admissions",
    readTime: "15 - 20 mins read",
    title: "How to Choose the Right College After 12th",
    description:
      "Learn the top factors students must consider before selecting a college. From placements to campus culture, we cover it all.",
  };

  // Horizontal blog cards
  const horizontalBlogs = [
    {
      id: 2,
      imageUrl: "/dummyimg/blogcard.png",
      category: "Exam Preparation",
      readTime: "15 - 20 mins read",
      title: "NEET 2025: Updated Syllabus, Pattern & Preparation Plan",
    },
    {
      id: 3,
      imageUrl: "/dummyimg/blogcard.png",
      category: "Exam Preparation",
      readTime: "15 - 20 mins read",
      title: "NEET 2025: Updated Syllabus, Pattern & Preparation Plan",
    },
  ];

  // All blog articles
  const allBlogs = [
    {
      id: 4,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 25, 2025",
      title: "List of Colleges for 60-70 Percentile in JEE Main 2026",
    },
    {
      id: 5,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 26, 2025",
      title: "Top Engineering Colleges Accepting JEE Main Scores",
    },
    {
      id: 6,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 27, 2025",
      title: "Colleges with Lower Cut-Offs for JEE Main Candidates",
    },
    {
      id: 7,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 28, 2025",
      title: "Best Private Colleges for JEE Main Aspirants",
    },
    {
      id: 8,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 29, 2025",
      title: "Emerging Engineering Colleges in India",
    },
    {
      id: 9,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 30, 2025",
      title: "Colleges Offering Direct Admission for JEE Main",
    },
    {
      id: 10,
      imageUrl: "/dummyimg/blogcard.png",
      date: "July 31, 2025",
      title: "Top Government Colleges for JEE Main Scores",
    },
    {
      id: 11,
      imageUrl: "/dummyimg/blogcard.png",
      date: "August 1, 2025",
      title: "Colleges with Special Scholarships for JEE Students",
    },
    {
      id: 12,
      imageUrl: "/dummyimg/blogcard.png",
      date: "August 2, 2025",
      title: "How to Prepare for JEE Main 2026: Complete Guide",
    },
    {
      id: 13,
      imageUrl: "/dummyimg/blogcard.png",
      date: "August 3, 2025",
      title: "JEE Main Cut-Off Trends: What to Expect",
    },
    {
      id: 14,
      imageUrl: "/dummyimg/blogcard.png",
      date: "August 4, 2025",
      title: "Best Study Materials for JEE Main Preparation",
    },
    {
      id: 15,
      imageUrl: "/dummyimg/blogcard.png",
      date: "August 5, 2025",
      title: "JEE Main vs JEE Advanced: Key Differences",
    },
  ];

  // Calculate pagination
  const totalPages = Math.ceil(allBlogs.length / cardsPerPage);
  const startIndex = (currentPage - 1) * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const currentBlogs = allBlogs.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-[#fdfdfd]">
      {/* Hero Section */}
      <BlogHero />

      {/* Main Content */}
      <ContentWrapper className="flex flex-col gap-8 md:gap-16 py-4 md:py-16">
        {/* Featured Blog Section */}
        <FeaturedBlogSection
          featuredBlog={featuredBlog}
          horizontalBlogs={horizontalBlogs}
          onBlogClick={(blogId) => {
            router.push(`/blog/${blogId}`);
          }}
          onBookmark={(blogId) => {
            console.log("Bookmark blog:", blogId);
          }}
        />

        {/* Latest Articles Section */}
        <LatestArticlesSection
          blogs={currentBlogs}
          onBlogClick={(blogId) => {
            router.push(`/blog/${blogId}`);
          }}
        />

        {/* Pagination */}
        <div className="flex justify-center">
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </ContentWrapper>
    </div>
  );
}
