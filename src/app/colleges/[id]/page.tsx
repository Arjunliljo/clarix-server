import HeroSection from "./components/HeroSection";
import NavigationTabs from "./components/NavigationTabs";
import OverviewAndPlacementSection from "./components/OverviewAndPlacementSection";
import CourseSection from "./components/CourseSection";
import AdmissionSection from "./components/AdmissionSection";
import FeeSection from "./components/FeeSection";
import PlacementSection from "./components/PlacementSection";

export default function CollegeDetailsPage() {
  return (
    <div className="bg-[#FDFDFD] px-5 xl:px-2 w-full">
      <HeroSection />
      <NavigationTabs />
      <OverviewAndPlacementSection />
      <CourseSection />
      <AdmissionSection />
      <FeeSection />
      <PlacementSection />
    </div>
  );
}
