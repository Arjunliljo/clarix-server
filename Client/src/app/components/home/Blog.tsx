"use client";

import BlogCard from "@/components/common/Cards/blogCard";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import { useRouter } from "next/navigation";
import { useCmsHomepage } from "@/hooks/cms/useCmsHomepage";
const mockBlogs = [
  {
    id: 1,
    date: "July 25, 2025",
    title: "List of Colleges for 60-70 Percentile in JEE Main 2026",
    imageUrl:
      "http://localhost:3845/assets/eb71958dd86cb1aa6c4106b9c21ab5f2f15e4cf6.png",
  },
  {
    id: 2,
    date: "July 26, 2025",
    title: "Top Engineering Colleges Accepting JEE Main Scores",
    imageUrl:
      "http://localhost:3845/assets/6e9884ae711decb9794b83683177d10e81d763b9.png",
  },
  {
    id: 3,
    date: "July 27, 2025",
    title: "Colleges with Lower Cut-Offs for JEE Main Candidates",
    imageUrl:
      "http://localhost:3845/assets/1019b736bf78ac31c1cdb70cff0e0894b18c242f.png",
  },
  {
    id: 4,
    date: "July 28, 2025",
    title: "Best Private Colleges for JEE Main Aspirants",
    imageUrl:
      "http://localhost:3845/assets/b115c7b6b00304f348e05852cde51756e6960cf8.png",
  },
];

export default function Blog() {
  const router = useRouter();
  const { contentBlocks } = useCmsHomepage();

  // Prefer a block tagged for this section; otherwise fall back to fourth block (index 3)
  const blogBlock =
    contentBlocks?.blocks?.find((block) => block.sectionKey === "blog") ??
    contentBlocks?.blocks?.[3];

  const title = blogBlock?.title ?? "";
  const description = blogBlock?.description ?? "";

  return (
    <section className="w-full bg-white py-10 md:py-20 lg:py-24">
      <ContentWrapper className="flex flex-col items-center px-4 md:px-10">
        {/* Heading block */}
        <header className="flex max-w-[567px] flex-col items-center gap-3 text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-(--color-background) px-5 py-2">
            <p className="font-poppins text-base leading-5 text-primary">
              Blogs
            </p>
          </div>
          <h2 className="font-helvetica text-[32px] leading-[38px] tracking-[-0.02em] text-(--text-headline) md:text-[40px] md:leading-[46px] lg:text-[48px] lg:leading-[48px]">
            {title}
          </h2>
          <p className="font-poppins text-base leading-5 text-text-sub md:max-w-[472px]">
            {description}
          </p>
        </header>

        {/* Blog cards */}
        <div className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {mockBlogs.map((blog) => (
            <div key={blog.id} className="flex justify-center">
              <BlogCard
                date={blog.date}
                title={blog.title}
              // imageUrl={blog.imageUrl}
              />
            </div>
          ))}
        </div>

        {/* Read more button */}
        <div className="mt-10 flex w-full justify-center">
          <Button
            variant="primaryRound"
            size="md"
            className="gap-2 px-4 py-2 md:gap-3 md:px-6 md:py-2.5 font-poppins text-[14px] md:text-base cursor-pointer"
            onClick={() => router.push("/blog")}
          >
            <span>Read More Blog</span>
            <ArrowRightIcon className="w-5 h-5 md:w-6 md:h-6" width={24} height={24} fill="#FAF9F6" />
          </Button>
        </div>
      </ContentWrapper>
    </section>
  );
}
