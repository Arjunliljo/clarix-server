import Hero from "@/app/components/home/Hero";
import CareerStreams from "@/app/components/home/CareerStreams";
import Stats from "@/app/components/home/Stats";
import ExploreColleges from "@/app/components/home/ExploreColleges";
import CareerHub from "@/app/components/home/CareerHub";
import StudentStories from "@/app/components/home/StudentStories";
import Blog from "@/app/components/home/Blog";
import FAQ from "@/app/components/home/FAQ";
import GetInTouch from "@/app/components/home/GetInTouch";
import CollegeCard from "@/components/common/Cards/collageCard";
import ExamCard from "@/components/common/Cards/examCard";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <CareerStreams />
      <Stats />
      {/* <CollegeCard /> */}
      <ExamCard />
      <ExploreColleges />
      <CareerHub />
      <StudentStories />
      <Blog />
      <FAQ />
      <GetInTouch />
    </main>
  );
}
