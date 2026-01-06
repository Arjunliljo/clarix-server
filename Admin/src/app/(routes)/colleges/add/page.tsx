"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import AddSidebar from "./(components)/common/AddSidebar";
import { useState } from "react";
import BasicInfo from "./(components)/BasicInfo/BasicInfo";
import Overview from "./(components)/Overview/Overview";
import Course from "./(components)/Course/Course";
import Admission from "./(components)/Admission/Admission";
import Fee from "./(components)/Fee/Fee";
import Placement from "./(components)/placement/Placement";
import CampusLife from "./(components)/CampusLife/CampusLife";
import Gallery from "./(components)/Gallery/Gallery";
import FAQ from "./(components)/FAQ/Faq";
import FormActionFooter from "./(components)/common/FormActionFooter";

const tabs = [
  "Basic Information",
  "Overview",
  "Courses & Programs",
  "Admissions & Exams",
  "Fees & Scholarships",
  "Placements",
  "Campus Life",
  "Gallery",
  "FAQs",
];

export default function AddCollegePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Basic Information");

  const currentTabIndex = tabs.indexOf(activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabs.length - 1;

  const handleNext = () => {
    if (!isLastTab) {
      setActiveTab(tabs[currentTabIndex + 1]);
    } else {
      // Handle submit logic here
      console.log("Form submitted!");
    }
  };

  const handleBack = () => {
    if (!isFirstTab) {
      setActiveTab(tabs[currentTabIndex - 1]);
    }
  };

  return (
    <div className="flex flex-col h-full gap-6 ">
      <div className="flex items-start px-1">
        <div
          className="flex items-center justify-start mb-1 cursor-pointer w-8 h-8 rounded-full hover:bg-gray-100"
          onClick={() => router.back()}
        >
          <ChevronLeft className="text-black" />
        </div>

        <SectionHeading
          title="Add New College"
          description="Enter verified college information to make it discoverable across Clarix"
        />
      </div>

      <div className="flex flex-1 rounded-xl border border-black/10 bg-white overflow-hidden">
        <AddSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* right section */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Scrollable content area */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === "Basic Information" && <BasicInfo />}
            {activeTab === "Overview" && <Overview />}
            {activeTab === "Courses & Programs" && <Course />}
            {activeTab === "Admissions & Exams" && <Admission />}
            {activeTab === "Fees & Scholarships" && <Fee />}
            {activeTab === "Placements" && <Placement />}
            {activeTab === "Campus Life" && <CampusLife />}
            {activeTab === "Gallery" && <Gallery />}
            {activeTab === "FAQs" && <FAQ />}
          </div>

          {/* Sticky footer */}
          <div className="sticky bottom-0 border-t border-black/10 px-6 bg-white shrink-0">
            <FormActionFooter
              onBack={handleBack}
              onNext={handleNext}
              isFirstTab={isFirstTab}
              isLastTab={isLastTab}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
