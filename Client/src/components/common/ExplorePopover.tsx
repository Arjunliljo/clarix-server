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
import ExplorePopoverContent from "./ExplorePopoverContent";
import { explorePopoverContentSections } from "@/app/utilities/DummyData";

interface ExplorePopoverProps {
  children: ReactNode;
  className?: string;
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

interface ContentColumn {
  title: string;
  items: string[];
  width?: string;
}

interface ContentSection {
  columns: ContentColumn[];
}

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
          <span key={index} className="hover:text-[#513392] transition-colors">
            {item}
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

export default function ExplorePopover({
  children,
  className,
}: ExplorePopoverProps) {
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
    <ExplorePopoverContent
      navItems={navItems}
      contentSections={explorePopoverContentSections}
      hoveredIndex={hoveredIndex}
      setHoveredIndex={setHoveredIndex}
      selectedIndex={selectedIndex}
      setSelectedIndex={setSelectedIndex}
      getIsActive={getIsActive}
      activeContentIndex={activeContentIndex}
    />
  );

  return (
    <div className={className}>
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
    </div>
  );
}
