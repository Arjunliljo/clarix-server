"use client";

import { useState } from "react";
import { Search, ChevronDown, MapPin, MoreVertical, Star } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

interface College {
  id: string;
  name: string;
  location: string;
  type: "Government" | "Private";
  status: "Live" | "Under Review" | "Draft";
  courses: number;
  students: number;
  rating: number;
  image: string;
}

const colleges: College[] = [
  {
    id: "1",
    name: "Indian Institute of Technology, Delhi",
    location: "Mumbai, Maharashtra",
    type: "Government",
    status: "Live",
    courses: 45,
    students: 12000,
    rating: 4.8,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "2",
    name: "National Institute of Technology, Trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    type: "Government",
    status: "Under Review",
    courses: 40,
    students: 6000,
    rating: 4.6,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "3",
    name: "Indian Institute of Science, Bangalore",
    location: "Bangalore, Karnataka",
    type: "Government",
    status: "Live",
    courses: 50,
    students: 8500,
    rating: 4.7,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "4",
    name: "Birla Institute of Technology and Science, Pilani",
    location: "Pilani, Rajasthan",
    type: "Private",
    status: "Draft",
    courses: 30,
    students: 10000,
    rating: 4.5,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "5",
    name: "Vellore Institute of Technology, Vellore",
    location: "Vellore, Tamil Nadu",
    type: "Private",
    status: "Under Review",
    courses: 35,
    students: 14000,
    rating: 4.4,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "6",
    name: "Manipal Academy of Higher Education, Manipal",
    location: "Manipal, Karnataka",
    type: "Private",
    status: "Draft",
    courses: 25,
    students: 9500,
    rating: 4.3,
    image: "/assets/DummyCollege.png",
  },
  {
    id: "7",
    name: "Indian Institute of Technology, Bombay",
    location: "Mumbai, Maharashtra",
    type: "Government",
    status: "Live",
    courses: 45,
    students: 11000,
    rating: 4.8,
    image: "/assets/DummyCollege.png",
  },
];

const getStatusColor = (status: College["status"]) => {
  switch (status) {
    case "Live":
      return {
        bg: "bg-[rgba(11,255,84,0.2)]",
        text: "text-[#08ab41]",
      };
    case "Under Review":
      return {
        bg: "bg-[rgba(255,145,11,0.2)]",
        text: "text-[#da710f]",
      };
    case "Draft":
      return {
        bg: "bg-[rgba(134,143,139,0.2)]",
        text: "text-[#7d8682]",
      };
  }
};

export function CollegesList() {
  const [activeTab, setActiveTab] = useState<"Colleges" | "Courses">("Colleges");
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);

  const toggleSelection = (id: string) => {
    setSelectedColleges((prev) =>
      prev.includes(id) ? prev.filter((collegeId) => collegeId !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white border-[0.5px] border-[#a6c3b9] border-solid rounded-[18px] p-5 mt-6">
      <div className="flex flex-col gap-4">
        {/* Search and Filter Bar */}
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-3 items-center justify-between w-full">
            {/* Checkbox for select all */}
            <input
              type="checkbox"
              className="w-4 h-4 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
            />
            <div className="flex gap-6 items-center flex-1 justify-between w-full mr-4">
              {/* Search Bar */}
              <div className="bg-white border-[0.5px] border-[#aac4bc] border-solid rounded-[14px] pl-3 pr-4 py-2 flex items-center gap-1.5 min-w-[200px] flex-1">
                <Search className="w-4 h-4 text-[#7f9788] flex-shrink-0" />
                <Input
                  type="text"
                  placeholder="Search"
                  className="border-0 bg-transparent p-0 text-sm leading-4 text-[#7f9788] placeholder:text-[#7f9788] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto flex-1 min-w-0"
                />
              </div>

              {/* Toggle Buttons */}
              <div className="bg-[#fafefc] border-[0.5px] border-[#aac4bc] border-solid rounded-[10px] p-[2px] flex gap-[4px]">
                <button
                  onClick={() => setActiveTab("Colleges")}
                  className={`px-4 py-2 rounded-[9px] text-sm font-medium leading-4 transition-all ${
                    activeTab === "Colleges"
                      ? "bg-[#0dba85] text-[#f0f9f4] shadow-[1px_1px_2px_0px_rgba(13,186,133,0.29)]"
                      : "bg-transparent text-[#868f8b]"
                  }`}
                >
                  Colleges
                </button>
                <button
                  onClick={() => setActiveTab("Courses")}
                  className={`px-4 py-2 rounded-[9px] text-sm font-medium leading-4 transition-all ${
                    activeTab === "Courses"
                      ? "bg-[#0dba85] text-[#f0f9f4] shadow-[1px_1px_2px_0px_rgba(13,186,133,0.29)]"
                      : "bg-transparent text-[#868f8b]"
                  }`}
                >
                  Courses
                </button>
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-3 items-center">
            <Button
              variant="outline"
              className="bg-[#1c1d1d] border-[#868f8b] border-[0.5px] border-solid text-white hover:bg-[#1c1d1d]/90 h-auto px-3 py-2 rounded-[10px] w-[148px] justify-between"
            >
              <span className="text-sm font-medium leading-4">All Types</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="bg-[#1c1d1d] border-[#868f8b] border-[0.5px] border-solid text-white hover:bg-[#1c1d1d]/90 h-auto px-3 py-2 rounded-[10px] w-[148px] justify-between"
            >
              <span className="text-sm font-medium leading-4">All Status</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Colleges List */}
        <div className="flex flex-col gap-2">
          {colleges.map((college, index) => {
            const statusColors = getStatusColor(college.status);
            const isSelected = selectedColleges.includes(college.id);

            return (
              <div key={college.id}>
                <div className="flex items-center justify-between w-full py-2">
                  {/* Left Section: Checkbox, Image, Info */}
                  <div className="flex gap-3 items-center flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelection(college.id)}
                      className="w-4 h-4 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
                    />
                    <div className="flex gap-3 items-center">
                      {/* College Image */}
                      <div className="h-12 w-12 rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                        <img
                          src={college.image}
                          alt={college.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* College Info */}
                      <div className="flex flex-col gap-0.5">
                        <div className="flex gap-2 items-center">
                          <h3 className="font-medium text-base leading-5 text-[#364440] whitespace-nowrap">
                            {college.name}
                          </h3>
                          <span
                            className={`${statusColors.bg} ${statusColors.text} px-3 py-1 rounded-[40px] text-xs font-normal leading-5 tracking-[-0.28px] whitespace-nowrap`}
                          >
                            {college.status}
                          </span>
                        </div>
                        <div className="flex gap-2 items-center">
                          <div className="flex gap-0.5 items-center h-4">
                            <MapPin className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                            <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                              {college.location}
                            </span>
                          </div>
                          <div className="w-1 h-1 rounded-full bg-[#868f8b]" />
                          <span className="text-xs font-normal leading-4 text-[#868f8b] whitespace-nowrap">
                            {college.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Section: Stats and Options */}
                  <div className="flex gap-6 items-center px-0">
                    <div className="flex gap-3 items-center">
                      {/* Courses */}
                      <div className="flex flex-col gap-1.5 items-center w-[53px]">
                        <p className="font-medium text-sm leading-5 text-[#364440] text-center tracking-[-0.32px] w-full">
                          {college.courses}
                        </p>
                        <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px] w-full text-center">
                          Courses
                        </p>
                      </div>

                      {/* Students */}
                      <div className="flex flex-col gap-1.5 items-center whitespace-nowrap">
                        <p className="font-medium text-sm leading-5 text-[#364440] text-center tracking-[-0.32px]">
                          {college.students.toLocaleString()}
                        </p>
                        <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px]">
                          Students
                        </p>
                      </div>

                      {/* Rating */}
                      <div className="flex flex-col gap-1.5 items-center whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-[#ffc107] text-[#ffc107]" />
                          <p className="font-medium text-sm leading-5 text-[#ffc107] text-center tracking-[-0.32px]">
                            {college.rating}
                          </p>
                        </div>
                        <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px]">
                          Rating
                        </p>
                      </div>
                    </div>

                    {/* Options Menu */}
                    <button className="w-5 h-5 flex items-center justify-center cursor-pointer">
                      <MoreVertical className="w-5 h-5 text-[#364440]" />
                    </button>
                  </div>
                </div>

                {/* Divider */}
                {index < colleges.length - 1 && (
                  <div className="h-px bg-[#aac4bc] w-full mt-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

