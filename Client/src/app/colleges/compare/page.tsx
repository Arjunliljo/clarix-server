"use client";

import React, { useState } from "react";
import HeroSection from "./components/HeroSection";
import NoCollegesSelected from "./components/NoCollegesSelected";
import NeedHelpDeciding from "./components/NeedHelpDeciding";
import CompareView, { College } from "./components/CompareView";

// Sample colleges data for initial state
const sampleColleges: College[] = [
  {
    id: "1",
    name: "MIT College of Engineering Mumbai",
    location: "Mumbai, Maharashtra",
    image: "/Testcollergeimage.png",
    logo: "/collegelogo.png",
    type: "Government",
    establishedYear: "1961",
    naacAccreditation: "A++",
    nirfRank: "#2",
    category: "Engineering & Technology",
    popularCourses: [
      "B.Tech Computer Science",
      "B.Tech Electrical",
      "M.Tech AI/ML",
      "MBA",
    ],
    entranceExams: ["JEE Advanced", "GATE", "CAT"],
    eligibility: "75% in 10+2 PCM + JEE Advanced Rank",
    courseDuration: "4 Years (B.Tech)",
    courseType: "UG/PG/PhD",
    tuitionFee: "₹2,25,000/year",
    hostelFee: "₹45,000/year",
    registrationFee: "₹5,000",
    examFee: "₹2,000/sem",
    estimatedTotalCost: "₹11-12 Lakhs (4 years)",
    scholarships: [
      "Merit Scholarship",
      "Need-Based Scholarship",
      "Sports Scholarship",
    ],
    avgPackage: "₹21.5 LPA",
    highestPackage: "₹2.4 Cr (International)",
    topRecruiters: ["Google", "Apple", "Microsoft"],
    placementRate: 95,
    internshipOpportunities: "₹8,500/month",
    alumniNetwork: "Strong global network",
    campusSize: "320 Acres",
    libraryLabs: "Central Library with 5L+ books, 50+ Research Labs",
    hostelFacilities: "13 Hostels, AC Rooms, WiFi, Mess",
    sportsRecreation: "Olympic-size Pool, Stadium, Gym, Multiple Courts",
    techInfrastructure: "High-speed WiFi, Smart Classrooms, HPC Center",
    safetySecurity: "24/7 Security, CCTV, Medical Center",
    overallRating: 4.8,
    ratingCount: 1234,
    facultyRating: 4.7,
    campusLifeRating: 4.6,
    placementRating: 4.9,
    reviewHighlights: [
      "Top 1% Engineering College in India",
      "World-class Research Facilities",
      "Strong Industry Connect",
    ],
    admissionProcess: "JEE Advanced → JoSAA Counselling",
    importantDates: "JEE Advanced: May 2024, Counselling: June-July",
    counsellingMode: "Online (JoSAA)",
    documentsRequired: [
      "10th & 12th Marksheets",
      "JEE Scorecard",
      "Category Certificate",
      "Photo & ID",
    ],
    applicationFee: "₹2,800",
    contactPhone: "+91-11-2659-7135",
    contactEmail: "admissions@clarix.in",
  },
  {
    id: "2",
    name: "SDM Institute of Management Delhi",
    location: "Delhi",
    image: "/Testcollergeimage.png",
    logo: "/collegelogo.png",
    type: "Deemed",
    establishedYear: "1964",
    naacAccreditation: "A",
    nirfRank: "#26",
    category: "Engineering & Science",
    popularCourses: [
      "B.Tech Computer Science",
      "B.Tech Electrical",
      "M.Tech AI/ML",
      "MBA",
    ],
    entranceExams: ["JEE Advanced", "GATE", "CAT"],
    eligibility: "75% in 10+2 PCM + JEE Advanced Rank",
    courseDuration: "4 Years (B.Tech)",
    courseType: "UG/PG/PhD",
    tuitionFee: "₹2,25,000/year",
    hostelFee: "₹45,000/year",
    registrationFee: "₹5,000",
    examFee: "₹2,000/sem",
    estimatedTotalCost: "₹11-12 Lakhs (4 years)",
    scholarships: ["Merit Scholarship", "Need-Based Scholarship"],
    avgPackage: "₹25 LPA",
    highestPackage: "₹3 Cr (National)",
    topRecruiters: ["Amazon", "Facebook", "IBM"],
    placementRate: 92,
    internshipOpportunities: "₹10,000/month",
    alumniNetwork: "Strong regional network",
    campusSize: "250 Acres",
    libraryLabs: "Science Library with 3L+ books, 30+ Research Labs",
    hostelFacilities:
      "8 Hostels, Shared Rooms, High-Speed Internet, Dining Hall",
    sportsRecreation:
      "Standard Pool, Sports Complex, Fitness Room, Tennis Courts",
    techInfrastructure: "Fast WiFi, Interactive Classrooms, Tech Lab",
    safetySecurity: "24/7 Surveillance, Emergency Services, Health Clinic",
    overallRating: 4.6,
    ratingCount: 987,
    facultyRating: 4.5,
    campusLifeRating: 4.4,
    placementRating: 4.7,
    reviewHighlights: [
      "Ranked Among Top 10 Colleges for Technology",
      "Strong Alumni Network",
      "Cutting-Edge Research",
    ],
    admissionProcess: "NEET UG → MCC Counselling",
    importantDates: "NEET UG: June 2024, Counselling: July-August",
    counsellingMode: "Online (MCC)",
    documentsRequired: [
      "10th & 12th Marksheets",
      "NEET Scorecard",
      "Aadhaar ID",
      "Passport Size Photo",
    ],
    applicationFee: "₹1,500",
    contactPhone: "+91-22-1234-5678",
    contactEmail: "admissions@clarix.in",
  },
  {
    id: "3",
    name: "IIMA College of Engineering Pilani",
    location: "Pilani, Rajasthan",
    image: "/Testcollergeimage.png",
    logo: "/collegelogo.png",
    type: "Private",
    establishedYear: "1964",
    naacAccreditation: "A++",
    nirfRank: "#11",
    category: "Engineering & Science",
    popularCourses: [
      "B.Tech Computer Science",
      "B.Tech Electrical",
      "M.Tech AI/ML",
      "MBA",
    ],
    entranceExams: ["JEE Advanced", "GATE", "CAT"],
    eligibility: "75% in 10+2 PCM + JEE Advanced Rank",
    courseDuration: "4 Years (B.Tech)",
    courseType: "UG/PG/PhD",
    tuitionFee: "₹2,25,000/year",
    hostelFee: "₹45,000/year",
    registrationFee: "₹5,000",
    examFee: "₹2,000/sem",
    estimatedTotalCost: "₹11-12 Lakhs (4 years)",
    scholarships: [
      "Merit Scholarship",
      "Need-Based Scholarship",
      "Sports Scholarship",
    ],
    avgPackage: "₹30 LPA",
    highestPackage: "₹4 Cr (Global)",
    topRecruiters: ["Tesla", "Salesforce", "Samsung"],
    placementRate: 98,
    internshipOpportunities: "₹12,000/month",
    alumniNetwork: "Elite global network",
    campusSize: "400 Acres",
    libraryLabs: "Digital Library with 7L+ books, 60+ Research Labs",
    hostelFacilities: "15 Hostels, Private Rooms, Free WiFi, Cafeteria",
    sportsRecreation:
      "Indoor Pool, Sports Arena, Wellness Center, Multi-Sport Courts",
    techInfrastructure: "Ultra-fast WiFi, Virtual Classrooms, Innovation Hub",
    safetySecurity: "24/7 Monitoring, Security Booths, Wellness Center",
    overallRating: 4.9,
    ratingCount: 1567,
    facultyRating: 4.8,
    campusLifeRating: 4.7,
    placementRating: 5.0,
    reviewHighlights: [
      "Top 5% Business School in Asia",
      "Award-winning Faculty",
      "Exceptional Career Services",
    ],
    admissionProcess: "GATE → IIT Admissions",
    importantDates: "GATE: February 2024, IIT Admissions: March-April",
    counsellingMode: "Online (IITs)",
    documentsRequired: [
      "10th & 12th Marksheets",
      "GATE Scorecard",
      "Recommendation Letter",
      "Photo ID",
    ],
    applicationFee: "₹1,200",
    contactPhone: "+91-80-2345-6789",
    contactEmail: "admissions@clarix.in",
  },
];

export default function CompareCollegesPage() {
  // TODO: Replace with actual state management (context, zustand, etc.)
  const [selectedColleges, setSelectedColleges] =
    useState<College[]>(sampleColleges);

  const handleRemoveCollege = (id: string) => {
    setSelectedColleges((prev) => prev.filter((college) => college.id !== id));
  };

  const handleAddCollege = () => {
    // TODO: Implement add college functionality (open modal, search, etc.)
    console.log("Add college clicked");
  };

  const handleClearAll = () => {
    setSelectedColleges([]);
  };

  const handleLoadSample = () => {
    // Reset to sample data
    setSelectedColleges(sampleColleges);
  };

  return (
    <>
      {selectedColleges.length === 0 ? (
        <>
          <HeroSection />
          <NoCollegesSelected onLoadSample={handleLoadSample} />
          <NeedHelpDeciding />
        </>
      ) : (
        <CompareView
          colleges={selectedColleges}
          onRemoveCollege={handleRemoveCollege}
          onAddCollege={handleAddCollege}
          onClearAll={handleClearAll}
        />
      )}
    </>
  );
}
