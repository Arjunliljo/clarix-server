import React from "react";
import SectionHeading from "@/components/common/Section/SectionHeading";
import SectionDescription from "@/components/common/Section/SectionDescription";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import StoryCard from "@/components/common/Cards/storieCard";
const testimonials = [
  {
    id: 1,
    name: "Rahul Verma",
    badge: "MSc Physics at IISc Bangalore",
    quote:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    avatar: "",
  },
  {
    id: 2,
    name: "Ananya Reddy",
    badge: "MA Economics at JNU",
    quote:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking throughout.",
    avatar: "",
  },
  {
    id: 3,
    name: "Priya Sharma",
    badge: "BTech Computer Science at IIT Delhi",
    quote:
      "Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth. The curriculum is well-structured with a perfect balance of theory and practical applications. Industry collaborations and internship programs provide real-world exposure. ",
    avatar: "",
  },
];

export default function StudentStories() {
  return (
    <section className="w-full bg-[#F6F7FF] py-4 sm:py-16">
      <ContentWrapper className="px-4 md:px-10">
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
        <div className="relative rounded-[28px]">
          <div className="grid items-start gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            {testimonials.map((story) => (
              <StoryCard
                key={story.id}
                // avatarUrl={story.avatar}
                name={story.name}
                course={story.badge}
                story={story.quote}
              />
            ))}
          </div>

          {/* CTA button */}
          <div className="mt-8 flex justify-center">
            <Button
              variant="primary"
              className="flex items-center gap-2 rounded-[30px] px-6 py-[10px] font-poppins text-[16px] leading-[20px]"
            >
              Read More Reviews
              <ArrowRightIcon width={24} height={24} fill="#FAF9F6" />
            </Button>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
