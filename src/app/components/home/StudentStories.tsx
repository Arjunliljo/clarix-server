import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";

const testimonials = [
  {
    id: 1,
    name: "Rahul Verma",
    badge: "MSc Physics at IISc Bangalore",
    quote:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    avatar:
      "http://localhost:3845/assets/2f1a8f8c8a7f5d9a1b43f4d6e0c9b12345678901.png",
  },
  {
    id: 2,
    name: "Ananya Reddy",
    badge: "MA Economics at JNU",
    quote:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking throughout.",
    avatar:
      "http://localhost:3845/assets/4b2c9de90ab3c4d5e6f7a80123456789abcdef12.png",
  },
  {
    id: 3,
    name: "Priya Sharma",
    badge: "BTech Computer Science at IIT Delhi",
    quote:
      "Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth.",
    avatar:
      "http://localhost:3845/assets/7c8d9ea0bf1234567890cdefab1234567890abcd.png",
  },
];

export default function StudentStories() {
  return (
    <section className="w-full bg-[#F6F7FF] py-16">
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8 lg:px-12">
        {/* Top label */}
        <div className="mb-6 flex justify-center">
          <span className="inline-flex rounded-full bg-white px-4 py-1 text-xs font-poppins uppercase tracking-[0.12em] text-[#767E92] shadow-sm">
            Student Stories
          </span>
        </div>

        {/* Heading + description */}
        <div className="mx-auto mb-10  text-center space-y-4">
          <SectionHeading
            title="Real Students. Real Experiences."
            className="text-[32px] leading-[40px] md:text-[40px] md:leading-[44px] lg:text-[48px] lg:leading-[48px]"
          />
          <SectionDescription className="">
            Over 100,000 verified reviews from real students across <br></br>
            India — helping you make confident college choices.
          </SectionDescription>
        </div>

        {/* Testimonials grid */}
        <div className="relative rounded-[28px] p-4  md:p-6 lg:p-8">
          <div className="grid gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            {testimonials.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#E2E4E8] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(23,30,55,0.06)] md:px-4 md:py-5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#F6F7FF]">
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-helvetica text-[14px] font-medium leading-[18px] text-[#162447]">
                      {story.name}
                    </p>
                    <p className="font-helvetica text-[12px] leading-[16px] text-[#767E92]">
                      {story.badge}
                    </p>
                  </div>
                </div>

                <p className="font-helvetica text-[13px] leading-[18px] text-[#4A5162]">
                  {story.quote}
                </p>
              </article>
            ))}
          </div>

          {/* CTA button */}
          <div className="mt-8 flex justify-center">
            <Button
              variant="primary"
              className="flex items-center gap-2 rounded-[30px] px-6 py-[10px] font-poppins text-[16px] leading-[20px]"
            >
              Read More Reviews
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z"
                  fill="#faf9f6"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
