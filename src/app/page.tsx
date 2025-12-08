import Hero from "@/components/home/Hero";
import CareerStreams from "@/components/home/CareerStreams";
import Stats from "@/components/home/Stats";
import ExploreColleges from "@/components/home/ExploreColleges";
import CareerHub from "@/components/home/CareerHub";
import StudentStories from "@/components/home/StudentStories";
import Blog from "@/components/home/Blog";
import FAQ from "@/components/home/FAQ";
import GetInTouch from "@/components/home/GetInTouch";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <CareerStreams />
      <Stats />
      <ExploreColleges />
      <CareerHub />
      <StudentStories />
      <Blog />
      <FAQ />
      <GetInTouch />
    </main>
  );
}
