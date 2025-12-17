import React from "react";
import BlogCard from "@/components/common/Cards/blogCard";

const mockBlogs = [
  {
    id: 1,
    date: "July 25, 2025",
    title: "List of Colleges for 60-70 Percentile in JEE Main 2026",
  },
  {
    id: 2,
    date: "July 20, 2025",
    title: "Top 10 Engineering Colleges Accepting JEE Main Score",
  },
  {
    id: 3,
    date: "July 15, 2025",
    title: "How to Prepare for JEE Main 2026 Alongside Board Exams",
  },
];

export default function Blog() {
  return (
    <section className="w-full px-4 py-10 md:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.12em] text-[#767e92]">
              From the blog
            </p>
            <h2 className="mt-1 font-helvetica text-[28px] leading-[34px] tracking-[-0.56px] text-[#162447] md:text-[32px] md:leading-[38px]">
              Latest insights &amp; exam guidance
            </h2>
          </div>
          <button
            type="button"
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#513392] md:mt-0"
          >
            View all articles
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#f0e9ff]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-3 w-3"
                fill="none"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </button>
        </header>

        <div className="flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {mockBlogs.map((blog) => (
            <div key={blog.id} className="shrink-0 md:shrink">
              <BlogCard date={blog.date} title={blog.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
