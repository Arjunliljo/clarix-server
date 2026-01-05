"use client";

import React from "react";
import BlogCardDetailed from "@/components/common/Cards/BlogCardDetailed";
import BlogCardHorizontal from "@/components/common/Cards/BlogCardHorizontal";
import { Button } from "@/components/common/Button";

interface FeaturedBlogSectionProps {
  featuredBlog: {
    id: number;
    imageUrl: string;
    category: string;
    readTime: string;
    title: string;
    description: string;
  };
  horizontalBlogs: Array<{
    id: number;
    imageUrl: string;
    category: string;
    readTime: string;
    title: string;
  }>;
  onBlogClick?: (blogId: number) => void;
  onBookmark?: (blogId: number) => void;
}

export default function FeaturedBlogSection({
  featuredBlog,
  horizontalBlogs,
  onBlogClick,
  onBookmark,
}: FeaturedBlogSectionProps) {
  return (
    <section className="flex gap-5 items-start w-full">
      {/* Featured Blog Card */}
      <BlogCardDetailed
        id={featuredBlog.id}
        imageUrl={featuredBlog.imageUrl}
        category={featuredBlog.category}
        readTime={featuredBlog.readTime}
        title={featuredBlog.title}
        description={featuredBlog.description}
        onReadMore={() => onBlogClick?.(featuredBlog.id)}
        onBookmark={() => onBookmark?.(featuredBlog.id)}
      />

      {/* Right Column: Newsletter + Horizontal Cards */}
      <div className="flex flex-col gap-5 flex-1">
        {/* Newsletter Card */}
        <div className="border-[10px] border-[rgba(147,97,255,0.2)] rounded-[20px] h-[250px] relative overflow-hidden shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)] bg-gradient-to-br from-[#8554ef] via-[#6b44c0] to-[#513392]">
          <div className="absolute left-[34px] top-1/2 -translate-y-1/2 flex flex-col gap-[22px] max-w-[434px]">
            <div className="flex flex-col gap-[10px] text-white">
              <h3 className="font-helvetica font-medium leading-[28px] text-[24px] tracking-[-0.48px] line-clamp-2">
                Stay Ahead in Your Education Journey !
              </h3>
              <p className="font-poppins text-[16px] leading-[20px] opacity-80">
                Subscribe to the newsletter for the latest news
              </p>
            </div>
            <div className="bg-[#f6f7ff] border-[0.5px] border-[rgba(147,97,255,0.2)] rounded-[90px] h-[47px] flex items-center pl-5 pr-1 py-1 gap-[131px]">
              <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                Your email address
              </p>
              <Button
                variant="primary"
                size="sm"
                className="bg-[#513392] rounded-[50px] px-[22px] py-[14px] text-white"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Horizontal Blog Cards */}
        <div className="flex flex-col gap-5">
          {horizontalBlogs.map((blog) => (
            <BlogCardHorizontal
              key={blog.id}
              id={blog.id}
              imageUrl={blog.imageUrl}
              category={blog.category}
              readTime={blog.readTime}
              title={blog.title}
              onReadMore={() => onBlogClick?.(blog.id)}
              onBookmark={() => onBookmark?.(blog.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
