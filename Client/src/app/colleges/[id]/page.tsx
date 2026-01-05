import HeroSection from "./components/heroSection/HeroSection";
import NavigationTabs from "./components/NavigationTabs";
import OverviewSection from "./components/overViewSection/OverviewSection";
import CourseSection from "./components/courseSection/CourseSection";
import AdmissionSection from "./components/admissionSection/AdmissionSection";
import FeeSection from "./components/feeSection/FeeSection";
import PlacementSection from "./components/placementSection/PlacementSection";
import RecruiterSection from "./components/recruitersSection/RecruiterSection";
import CampusLifeSection from "./components/campuslifeSection/CampusLifeSection";
import GallerySection from "./components/Gallery/GallerySection";
import FAQ from "@/app/components/common/FAQ";
import Review from "@/app/components/common/Review/Review";
import { faqsSectionedData } from "@/app/utilities/DummyData";

export default function CollegeDetailsPage() {
  return (
    <div className="bg-[#FDFDFD] w-full">
      <HeroSection />
      <NavigationTabs />
      <OverviewSection />
      <CourseSection />
      <AdmissionSection />
      <FeeSection />
      <PlacementSection />
      <RecruiterSection />
      <CampusLifeSection />
      <GallerySection />
      <Review />
      <FAQ
        title="FAQ MIT Mumbai"
        description="Find quick answers to the most common questions about admissions, courses, fees, placements, and campus facilities."
        data={faqsSectionedData}
      />
    </div>
  );
}
