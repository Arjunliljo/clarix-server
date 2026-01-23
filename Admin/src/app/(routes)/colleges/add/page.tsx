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
import { tabs } from "./data/data";


export default function AddCollegePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Basic Information");
  const [formData, setFormData] = useState({
    name: "",
    state: "",
    city: "",
    type: "",
    establishedYear: "",
    rating: "",
    accreditation: "",
    logo: null,
    brochure: null,
    description: "",
    university: "",
    students: "",
    campusSize: "",
    averageSalary: "",
    placementPercentage: "",
    highestSalary: "",
    recruiters: [],
    courses: [],
    applicationOpeningDate: "",
    applicationClosingDate: "",
    entranceExam: "",
    entranceExamDate: "",
    meritListAnnouncementDate: "",
    counsellingStartsFrom: "",
    accademicSectionStartsFrom: "",
    admissionMode: "",
    hostelFee: "",
    messFee: "",
    libraryFee: "",
    laboratoryFee: "",
    sportsFee: "",
    scholarships: [],
    facilities: [],
    clubsandsocieties: [],
    campusLifeDescription: "",
    campusImages: [],
    hostelImages: [],
    labsImages: [],
    eventsImages: [],
    admissionFaqs: [],
    courseFaqs: [],
    feesPaymentFaqs: [],
    scholarshipFaqs: [],
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const currentTabIndex = tabs.indexOf(activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabs.length - 1;

  const handleNext = () => {
    if (!isLastTab) {
      setActiveTab(tabs[currentTabIndex + 1]);
    } else {
      console.log("Form submitted and Data is : ", formData);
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

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === "Basic Information" && (
              <BasicInfo formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Overview" && (
              <Overview formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Courses & Programs" && (
              <Course formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Admissions & Exams" && (
              <Admission formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Fees & Scholarships" && (
              <Fee formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Placements" && (
              <Placement formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Campus Life" && (
              <CampusLife formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "Gallery" && (
              <Gallery formData={formData} onUpdate={handleInputChange} />
            )}
            {activeTab === "FAQs" && (
              <FAQ formData={formData} onUpdate={handleInputChange} />
            )}
          </div>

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
