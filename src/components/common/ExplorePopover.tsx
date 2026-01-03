"use client";

import Link from "next/link";
import { Popover } from "antd";
import { ReactNode, useState } from "react";
import {
  BuildingOneIcon,
  BookIcon,
  BusinessSuitCaseIcon,
  ChevronRightIcon,
  DocIcon,
  FundingIcon,
  OpenBookIcon,
} from "./Icons";
import Image from "next/image";

interface ExplorePopoverProps {
  children: ReactNode;
}

// Social Media Icons

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ width?: number; height?: number; fill?: string }>;
  iconWidth: number;
  iconHeight: number;
}

const navItems: NavItem[] = [
  {
    href: "/colleges",
    label: "Colleges",
    icon: BuildingOneIcon,
    iconWidth: 16,
    iconHeight: 16,
  },
  {
    href: "/courses",
    label: "Courses",
    icon: OpenBookIcon,
    iconWidth: 16,
    iconHeight: 16,
  },
  {
    href: "/exams",
    label: "Exams",
    icon: DocIcon,
    iconWidth: 16,
    iconHeight: 16,
  },
  {
    href: "/scholarships",
    label: "Scholarships",
    icon: FundingIcon,
    iconWidth: 16,
    iconHeight: 16,
  },
  {
    href: "/jobs-internships",
    label: "Jobs & Internships",
    icon: BusinessSuitCaseIcon,
    iconWidth: 16,
    iconHeight: 16,
  },
];

interface ContentItem {
  label: string;
  href?: string;
  className?: string;
}

interface ContentColumn {
  title: string;
  items: ContentItem[];
  width?: string;
}

interface ContentSection {
  columns: ContentColumn[];
}

// Colleges Content Data
const collegesContent: ContentSection = {
  columns: [
    {
      title: "By Stream",
      items: [
        {
          label: "Engineering",
          className: "text-[#513392] text-[15px] leading-5",
        },
        {
          label: "Architecture",
          className: "text-[#513392] text-[15px] leading-5",
        },
        {
          label: "Management",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Arts & Humanities",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Design",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "Law", className: "hover:text-[#513392] transition-colors" },
        {
          label: "Science",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Medical",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Pharmacy",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Hotel Management",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Commerce",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Location",
      items: [
        {
          label: "Delhi NCR",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Mumbai",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Bangalore",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Hyderabad",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Chennai",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Kolkata",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "Pune", className: "hover:text-[#513392] transition-colors" },
        {
          label: "Ahmedabad",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Jaipur",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "Surat", className: "hover:text-[#513392] transition-colors" },
        {
          label: "Lucknow",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Kerala",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Rankings",
      items: [
        {
          label: "NIRF Top 100",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "NAAC A+ Colleges",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Top Govt Colleges",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Top Private Colleges",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Best Emerging Colleges",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Ownership",
      items: [
        {
          label: "Government",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Private",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Deemed",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Autonomous",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
      width: "w-[124px]",
    },
  ],
};

// Courses Content Data
const coursesContent: ContentSection = {
  columns: [
    {
      title: "By Degree",
      items: [
        {
          label: "Diploma",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Postgraduate",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Certificate",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Doctorate (PhD)",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Stream",
      items: [
        {
          label: "Computer Science",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "AI & Data Science",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Finance & Accounting",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Business & Management",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Humanities",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Healthcare",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "Popular Courses",
      items: [
        {
          label: "B.Tech",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "MBBS", className: "hover:text-[#513392] transition-colors" },
        { label: "BBA", className: "hover:text-[#513392] transition-colors" },
        { label: "B.Com", className: "hover:text-[#513392] transition-colors" },
        {
          label: "M.Tech",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "B.Pharm",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "LLB/LLM",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "M.B.A", className: "hover:text-[#513392] transition-colors" },
        { label: "B.Sc", className: "hover:text-[#513392] transition-colors" },
        {
          label: "D.Pharm",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "Ph.D", className: "hover:text-[#513392] transition-colors" },
      ],
    },
  ],
};

// Exams Content Data
const examsContent: ContentSection = {
  columns: [
    {
      title: "By Category",
      items: [
        {
          label: "Engineering",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Medical",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Management",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Design",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "Law", className: "hover:text-[#513392] transition-colors" },
      ],
    },
    {
      title: "Popular Courses",
      items: [
        {
          label: "JEE Main",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "NEET", className: "hover:text-[#513392] transition-colors" },
        { label: "CAT", className: "hover:text-[#513392] transition-colors" },
        { label: "CUET", className: "hover:text-[#513392] transition-colors" },
        { label: "UPSC", className: "hover:text-[#513392] transition-colors" },
        { label: "CLAT", className: "hover:text-[#513392] transition-colors" },
        { label: "NIFT", className: "hover:text-[#513392] transition-colors" },
        { label: "GATE", className: "hover:text-[#513392] transition-colors" },
        { label: "NATA", className: "hover:text-[#513392] transition-colors" },
      ],
    },
  ],
};

// Scholarships Content Data
const scholarshipsContent: ContentSection = {
  columns: [
    {
      title: "By Category",
      items: [
        {
          label: "Merit-Based",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Need-Based",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Women Scholarships",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "SC/ST/OBC",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Minority",
          className: "hover:text-[#513392] transition-colors",
        },
        { label: "EWS", className: "hover:text-[#513392] transition-colors" },
        {
          label: "Disability Support",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Category",
      items: [
        {
          label: "Sports Scholarships",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Single Girl Child",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Armed Forces/Orphan",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Research / Fellowships",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Study Abroad Scholarships",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
  ],
};

// Jobs & Internships Content Data
const jobsInternshipsContent: ContentSection = {
  columns: [
    {
      title: "By Stream",
      items: [
        {
          label: "Internships",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Fresher Jobs",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Remote",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Campus Placements",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Apprenticeships",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "IT & Software",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Data Science",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Business & Management",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
    {
      title: "By Stream",
      items: [
        {
          label: "Digital Marketing",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Architecture & Planning",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Healthcare & Nursing",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Finance & Accounting",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Education & Teaching",
          className: "hover:text-[#513392] transition-colors",
        },
        {
          label: "Law & Legal Internships",
          className: "hover:text-[#513392] transition-colors",
        },
      ],
    },
  ],
};

// All content sections mapped by index
const contentSections: ContentSection[] = [
  collegesContent,
  coursesContent,
  examsContent,
  scholarshipsContent,
  jobsInternshipsContent,
];

// Reusable Column Component
const ContentColumn = ({ column }: { column: ContentColumn }) => {
  const columnWidth = column.width || "w-[217px]";

  return (
    <div className={`flex flex-col gap-[26px] ${columnWidth}`}>
      <h3 className="text-[#162447] text-base font-medium leading-5 uppercase font-helvetica">
        {column.title}
      </h3>
      <div className="flex flex-col gap-2 text-[#767e92] text-base leading-5">
        {column.items.map((item, index) => (
          <span
            key={index}
            className={
              item.className || "hover:text-[#513392] transition-colors"
            }
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

// Reusable Content Section Component
const ContentSection = ({ section }: { section: ContentSection }) => {
  // Special handling for Colleges section (By Rankings and By Ownership in same column)
  if (
    section.columns.length === 4 &&
    section.columns[2].title === "By Rankings"
  ) {
    return (
      <div className="flex gap-5 items-start">
        <ContentColumn column={section.columns[0]} />
        <ContentColumn column={section.columns[1]} />
        <div className="flex flex-col gap-10 w-[217px]">
          <ContentColumn column={section.columns[2]} />
          <ContentColumn column={section.columns[3]} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-5 items-start">
      {section.columns.map((column, index) => (
        <ContentColumn key={index} column={column} />
      ))}
    </div>
  );
};

export default function ExplorePopover({ children }: ExplorePopoverProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0); // Default to first item

  // Active if hovered, or if it's the selected item and not hovering any other item
  const getIsActive = (index: number) => {
    return (
      hoveredIndex === index ||
      (hoveredIndex === null && index === selectedIndex)
    );
  };

  // Determine which content to show: hovered item if hovering, otherwise selected item
  const activeContentIndex =
    hoveredIndex !== null ? hoveredIndex : selectedIndex;

  const explorePopoverContent = (
    <div
      className="flex w-[996px] h-[513px] bg-white rounded-[20px] shadow-[0px_0px_27.7px_1px_rgba(0,0,0,0.15)] overflow-hidden"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Left Sidebar */}
      <div className="w-[253px] h-full bg-[#513392] flex flex-col items-start px-[22px] pt-10 relative">
        {/* Navigation Items */}
        <div className="flex flex-col gap-0 w-[209px]">
          {navItems.map((item, index) => {
            const isActive = getIsActive(index);
            const IconComponent = item.icon;

            return (
              <div
                key={item.href}
                onClick={() => {
                  setSelectedIndex(index);
                  setHoveredIndex(null); // Reset hover when clicking
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => {
                  // Don't reset hover here - let it persist when moving to right side
                }}
                className={`h-[46px] w-full flex items-center justify-start gap-[6px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#f6f7ff] rounded-[6px] pl-[14px] pr-[16px]"
                    : "pl-[14px] rounded-[6px]"
                }`}
              >
                <IconComponent
                  width={item.iconWidth}
                  height={item.iconHeight}
                  fill={isActive ? "#162447" : "white"}
                />
                <span
                  className={`text-[14px] font-medium leading-5 font-helvetica ${
                    isActive ? "text-[#162447] flex-1" : "text-white"
                  }`}
                >
                  {item.label}
                </span>
                {isActive && (
                  <ChevronRightIcon width={18} height={18} fill="#162447" />
                )}
              </div>
            );
          })}
        </div>

        {/* Social Media Links */}
        <div className="absolute bottom-[38px] left-1/2 -translate-x-1/2 flex flex-col gap-3 items-center w-[188px]">
          <p className="text-white text-[14px] font-medium leading-5 font-helvetica w-full">
            Follow More
          </p>
          <div className="flex gap-[22px] items-center w-full">
            <a
              href="#"
              aria-label="Facebook"
              className="w-5 h-5 flex items-center justify-center"
            >
              <Image
                src="/icon/facebook.svg"
                alt="Facebook"
                width={20}
                height={20}
              />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-5 h-5 flex items-center justify-center"
            >
              <Image
                src="/icon/instagram.svg"
                alt="Instagram"
                width={20}
                height={20}
              />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-5 h-5 flex items-center justify-center"
            >
              <Image
                src="/icon/linked.svg"
                alt="LinkedIn"
                width={20}
                height={20}
              />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="w-5 h-5 flex items-center justify-center"
            >
              <Image
                src="/icon/youtube.svg"
                alt="YouTube"
                width={20}
                height={20}
              />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="w-5 h-5 flex items-center justify-center"
            >
              <Image
                src="/icon/twitter.svg"
                alt="Twitter"
                width={20}
                height={20}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 h-full bg-[#fcfcfc] rounded-tr-[20px] rounded-br-[20px] px-[26px] pt-10">
        {contentSections[activeContentIndex] && (
          <div className="flex gap-5 items-start">
            {contentSections[activeContentIndex].columns.map(
              (column, columnIndex) => {
                const columnWidth = column.width || "w-[217px]";

                // Special handling for Colleges section (By Rankings and By Ownership in same column)
                if (
                  contentSections[activeContentIndex].columns.length === 4 &&
                  columnIndex === 2 &&
                  column.title === "By Rankings"
                ) {
                  return (
                    <div
                      key={columnIndex}
                      className="flex flex-col gap-10 w-[217px]"
                    >
                      <div className={`flex flex-col gap-2 ${columnWidth}`}>
                        <h3 className="text-[#162447] text-base font-medium leading-5 uppercase font-helvetica">
                          {column.title}
                        </h3>
                        <div className="flex flex-col gap-1">
                          {column.items.map((item, itemIndex) => (
                            <div
                              key={itemIndex}
                              className={`group flex items-center justify-between px-2 py-[5px] rounded-[6px] transition-all duration-300 ease-in-out cursor-pointer hover:translate-x-1 ${
                                item.className?.includes("text-[#767e92]")
                                  ? item.className
                                  : "text-[#767e92] text-[15px] leading-5 hover:bg-[#f6f7ff] hover:text-[#513392]"
                              }`}
                            >
                              <span
                                className={
                                  item.className?.includes("text-[#767e92]")
                                    ? item.className
                                    : ""
                                }
                              >
                                {item.label}
                              </span>
                              <ChevronRightIcon
                                width={14}
                                height={14}
                                fill="#513392"
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                      {contentSections[activeContentIndex].columns[3] && (
                        <div
                          className={`flex flex-col gap-2 ${
                            contentSections[activeContentIndex].columns[3]
                              .width || "w-[217px]"
                          }`}
                        >
                          <h3 className="text-[#162447] text-base font-medium leading-5 uppercase font-helvetica">
                            {
                              contentSections[activeContentIndex].columns[3]
                                .title
                            }
                          </h3>
                          <div className="flex flex-col gap-1">
                            {contentSections[
                              activeContentIndex
                            ].columns[3].items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className={`group flex items-center justify-between px-2 py-[5px] rounded-[6px] transition-all duration-300 ease-in-out cursor-pointer hover:translate-x-1 ${
                                  item.className?.includes("text-[#767e92]")
                                    ? item.className
                                    : "text-[#767e92] text-[15px] leading-5 hover:bg-[#f6f7ff] hover:text-[#513392]"
                                }`}
                              >
                                <span
                                  className={
                                    item.className?.includes("text-[#767e92]")
                                      ? item.className
                                      : ""
                                  }
                                >
                                  {item.label}
                                </span>
                                <ChevronRightIcon
                                  width={14}
                                  height={14}
                                  fill="#513392"
                                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // Skip the 4th column if it's the Colleges section (already rendered above)
                if (
                  contentSections[activeContentIndex].columns.length === 4 &&
                  columnIndex === 3 &&
                  contentSections[activeContentIndex].columns[2]?.title ===
                    "By Rankings"
                ) {
                  return null;
                }

                return (
                  <div
                    key={columnIndex}
                    className={`flex flex-col gap-2 ${columnWidth}`}
                  >
                    <h3 className="text-[#162447] text-base font-medium leading-5 uppercase font-helvetica">
                      {column.title}
                    </h3>
                    <div className="flex flex-col gap-1">
                      {column.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className={`group flex items-center justify-between px-2 py-[5px] rounded-[6px] transition-all duration-300 ease-in-out cursor-pointer hover:translate-x-1 ${
                            item.className?.includes("text-[#767e92]")
                              ? item.className
                              : "text-[#767e92] text-[15px] leading-5 hover:bg-[#f6f7ff] hover:text-[#513392]"
                          }`}
                        >
                          <span
                            className={
                              item.className?.includes("text-[#767e92]")
                                ? item.className
                                : ""
                            }
                          >
                            {item.label}
                          </span>
                          <ChevronRightIcon
                            width={14}
                            height={14}
                            fill="#513392"
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Popover
      content={explorePopoverContent}
      trigger="hover"
      placement="bottomLeft"
      overlayClassName="explore-popover-wrapper"
      mouseEnterDelay={0.15}
      mouseLeaveDelay={0.15}
      overlayStyle={{ padding: 0, margin: 0 }}
      rootClassName="explore-popover-root"
    >
      {children}
    </Popover>
  );
}
