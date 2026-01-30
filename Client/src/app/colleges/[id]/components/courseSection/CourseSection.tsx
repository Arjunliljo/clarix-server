"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/common/Button";
import CourseCard from "@/components/common/Cards/CourseCard";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";

export default function CourseSection({ college }: any) {
  // Logic to determine degree level from course name or level field
  const getLevel = (course: any) => {
    if (course?.level) return course.level;
    const name = course?.name || "";
    if (name.startsWith("B.") || name.startsWith("Bachelor")) return "UG";
    if (name.startsWith("M.") || name.startsWith("Master") || name.includes("MBA")) return "PG";
    if (name.includes("Diploma") || name.startsWith("Diploma")) return "Diploma";
    return "Other";
  };

  // Derive available levels and streams from college data
  const { levels, streams } = useMemo(() => {
    if (!college?.courses) return { levels: [], streams: [] };

    const lvls = new Set<string>();
    const strms = new Set<string>();

    college.courses.forEach((course: any) => {
      lvls.add(getLevel(course));
      const streamTitle = typeof course?.stream === "string" ? course.stream : course?.stream?.title;
      if (streamTitle) strms.add(streamTitle);
    });

    return {
      levels: Array.from(lvls).sort(),
      streams: Array.from(strms).sort(),
    };
  }, [college?.courses]);

  const [selectedLevel, setSelectedLevel] = useState<string>("");
  const [selectedStream, setSelectedStream] = useState<string>("");

  // Set initial selection once data is available
  useEffect(() => {
    if (levels.length > 0 && !selectedLevel) {
      setSelectedLevel(levels.includes("UG") ? "UG" : levels[0]);
    }
    if (streams.length > 0 && !selectedStream) {
      setSelectedStream(streams[0]);
    }
  }, [levels, streams, selectedLevel, selectedStream]);

  const filteredCourses = useMemo(() => {
    if (!college?.courses) return [];

    return college.courses.filter((course: any) => {
      const courseLevel = getLevel(course);
      const levelMatch = selectedLevel ? courseLevel === selectedLevel : true;

      const courseStream = typeof course?.stream === "string" ? course.stream : course?.stream?.title;
      const streamMatch = selectedStream ? courseStream === selectedStream : true;

      return levelMatch && streamMatch;
    });
  }, [college?.courses, selectedLevel, selectedStream]);

  if (!college?.courses || college.courses.length === 0) return null;

  return (
    <div className="bg-[var(--background)] py-2 md:py-[2rem]">
      <ContentWrapper>
        <div className="flex flex-col gap-2 md:gap-4">
          <SectionHeading title="Courses Offered" />
          <SectionDescription className="max-w-[24rem]">
            Discover programs built to shape your future — compare outcomes,
            fees, and opportunities.
          </SectionDescription>

          <div className="flex flex-col gap-4 md:gap-[4rem] md:flex-row md:items-start md:justify-start">
            {levels.length > 0 && (
              <div className="flex flex-col gap-2 md:gap-4">
                <h3 className="text-[18px] md:text-[24px] leading-[22px] md:leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
                  Degree Level
                </h3>
                <div className="flex flex-wrap gap-[14px] items-center">
                  {levels.map((level) => (
                    <Button
                      key={level}
                      variant={selectedLevel === level ? "primary" : "outline"}
                      size="md"
                      className="rounded-[50px] text-[12px] md:text-[16px]"
                      onClick={() => setSelectedLevel(level)}
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {streams.length > 0 && (
              <div className="flex flex-col gap-2 md:gap-4 ">
                <h3 className="text-[18px] md:text-[24px] leading-[22px] md:leading-[28px] tracking-[-0.48px] font-medium text-[var(--text-headline)] font-helvetica">
                  Stream
                </h3>
                <div className="flex flex-wrap gap-[14px] items-center">
                  {streams.map((stream) => (
                    <Button
                      key={stream}
                      variant={selectedStream === stream ? "primary" : "outline"}
                      size="md"
                      className="rounded-[50px] text-[12px] md:text-[16px]"
                      onClick={() => setSelectedStream(stream)}
                    >
                      {stream}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </ContentWrapper>

      <div className="mt-8 md:mt-12">
        <ContentWrapper>
          {filteredCourses.length > 0 ? (
            <>
              {/* Mobile Scroll */}
              <div className="-mx-4 md:hidden">
                <div className="flex gap-3 overflow-x-auto px-4 pb-2">
                  {filteredCourses.map((course: any) => (
                    <div key={course?._id} className="min-w-[260px] max-w-[280px]">
                      <CourseCard course={course} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop Grid */}
              <div className="hidden md:block">
                <GridWrapper colsDesktop={4} className="gap-[14px]">
                  {filteredCourses.map((course: any) => (
                    <CourseCard key={course?._id} course={course} />
                  ))}
                </GridWrapper>
              </div>
            </>
          ) : (
            <div className="py-10 text-center text-[var(--text-sub)]">
              No courses found for the selected filters.
            </div>
          )}
        </ContentWrapper>
      </div>
    </div>
  );
}
