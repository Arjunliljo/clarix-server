import HeroSection from "./components/heroSection/HeroSection";
import NavigationTabs from "./components/NavigationTabs";
import OverviewSection from "./components/overViewSection/OverviewSection";
import CourseSection from "./components/courseSection/CourseSection";
import AdmissionSection from "./components/admissionSection/AdmissionSection";
import FeeSection from "./components/feeSection/FeeSection";
import PlacementSection from "./components/placementSection/PlacementSection";
import RecruiterSection from "./components/recruitersSection/RecruiterSection";
import CampusLifeSection from "./components/campuslifeSection/CampusLifeSection";

export default function CollegeDetailsPage() {
  return (
    <div className="bg-[#FDFDFD] px-5 xl:px-2 w-full">
      <HeroSection />
      <NavigationTabs />
      <OverviewSection />
      <CourseSection />
      <AdmissionSection />
      <FeeSection />
      <PlacementSection />
      <RecruiterSection />
      <CampusLifeSection />
    </div>
  );
}
