import Link from "next/link";
import Image from "next/image";
interface FooterLink {
  href: string;
  text: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
  width: string;
  overflowClip?: boolean;
  titleWidth?: string;
}

const footerSections: FooterSection[] = [
  {
    title: "Explore Colleges",
    width: "w-[160px]",
    titleWidth: "w-full",
    links: [
      { href: "#", text: "Top Colleges in India" },
      { href: "#", text: "Engineering Colleges" },
      { href: "#", text: "Medical Colleges" },
      { href: "#", text: "Management Colleges" },
      { href: "#", text: "Law Colleges" },
      { href: "#", text: "Arts & Science Colleges" },
      { href: "#", text: "Commerce Colleges" },
      { href: "#", text: "Pharmacy Colleges" },
      { href: "#", text: "Architecture Colleges" },
      { href: "#", text: "Hotel Management Colleges" },
    ],
  },
  {
    title: "Courses",
    width: "w-[110px]",
    links: [
      { href: "#", text: "B.Tech" },
      { href: "#", text: "MBA" },
      { href: "#", text: "BBA" },
      { href: "#", text: "BCA" },
      { href: "#", text: "B.Sc" },
      { href: "#", text: "M.Tech" },
      { href: "#", text: "B.Com" },
      { href: "#", text: "BA" },
      { href: "#", text: "B.Pharm" },
      { href: "#", text: "LLB" },
    ],
  },
  {
    title: "Exams",
    width: "w-[110px]",
    links: [
      { href: "#", text: "JEE Main" },
      { href: "#", text: "NEET" },
      { href: "#", text: "CAT" },
      { href: "#", text: "CUET UG" },
      { href: "#", text: "GATE" },
      { href: "#", text: "CLAT" },
      { href: "#", text: "NIFT" },
    ],
  },
  {
    title: "Admissions",
    width: "w-[160px]",
    overflowClip: true,
    links: [
      { href: "#", text: "UG Admissions" },
      { href: "#", text: "PG Admissions" },
      { href: "#", text: "Application Deadlines" },
      { href: "#", text: "Cut-Off Announcements" },
    ],
  },
  {
    title: "Scholarships",
    width: "w-[160px]",
    links: [
      { href: "#", text: "Merit-Based Scholarships" },
      { href: "#", text: "Need-Based Scholarships" },
      { href: "#", text: "Government Scholarships" },
      { href: "#", text: "State Scholarships" },
      { href: "#", text: "Minority Scholarships" },
      { href: "#", text: "Women Scholarships" },
      { href: "#", text: "Private/Corporate Scholarships" },
      { href: "#", text: "Find Scholarships for You" },
    ],
  },
  {
    title: "About",
    width: "w-[140px]",
    links: [
      { href: "#", text: "About Us" },
      { href: "#", text: "Careers" },
      { href: "#", text: "Contact" },
      { href: "#", text: "Compare Colleges" },
      { href: "#", text: "Jobs & Internships" },
    ],
  },
];

export default function FooterMain() {
  const year = new Date().getFullYear();

  return (
    <div className="flex flex-col gap-10 items-start relative w-full py-8 pt-16">
      {/* Top Section: Logo and Navigation Links */}
      <div className="flex flex-col gap-11 items-end relative w-full">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start relative w-full">
          {/* Logo */}
          <div className="h-[50px] relative shrink-0 w-[130px]">
            <img
              alt="Clarix Education Logo"
              className="block max-w-none size-full"
              src="/images/log.png"
            />
          </div>

          {/* Navigation Columns */}
          <div className="flex flex-nowrap gap-6 md:gap-8 items-start justify-between relative flex-1">
            {footerSections.map((section, index) => (
              <div
                key={index}
                className={`flex flex-col gap-4 items-start px-0 py-[3px] relative shrink-0 text-base tracking-[-0.32px] ${
                  section.width
                } ${section.overflowClip ? "overflow-clip" : ""}`}
              >
                <p
                  className={`font-helvetica font-medium leading-5 text-sm relative shrink-0 text-[#767e92] uppercase ${
                    section.titleWidth || "whitespace-nowrap"
                  }`}
                >
                  {section.title}
                </p>
                <div className="font-helvetica font-normal leading-7 relative shrink-0 text-[#162447] w-full text-sm">
                  {section.links.map((link, linkIndex) => (
                    <Link
                      key={linkIndex}
                      href={link.href}
                      className={`block ${
                        linkIndex < section.links.length - 1 ? "mb-0" : ""
                      } hover:text-[#513392] transition-colors`}
                    >
                      {link.text}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email Subscription */}
        <div className="bg-[#f6f7ff] border-[0.5px] border-[rgba(147,97,255,0.2)] border-solid flex flex-col sm:flex-row gap-3 items-center justify-center pl-5 pr-1 py-1 relative rounded-[90px] shrink-0 w-full sm:w-auto sm:min-w-[500px]">
          <input
            type="email"
            placeholder="Your email address"
            className="font-poppins font-normal leading-5 relative shrink-0 text-[#767e92] text-sm bg-transparent border-none outline-none flex-1 min-w-[200px] px-2 py-1.5"
          />
          <button className="bg-[#513392] flex items-center justify-center px-5 py-2 relative rounded-[50px] shrink-0 hover:bg-[#3f2672] transition-colors cursor-pointer">
            <p className="font-poppins font-normal leading-5 relative shrink-0 text-sm whitespace-nowrap text-white">
              Subscribe
            </p>
          </button>
        </div>
      </div>

      {/* Bottom Section: Copyright and Social Media */}
      <div className="flex flex-wrap gap-10 items-end relative shrink-0 w-full">
        {/* Divider Line */}
        <div className="h-px bg-[#767e92] opacity-20 w-full"></div>

        {/* Copyright and Social Links */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-[89px] items-start sm:items-center justify-between w-full">
          {/* Copyright and Legal Links */}
          <div className="flex flex-wrap gap-6 items-center">
            <p className="font-poppins font-normal leading-5 relative shrink-0 text-[#767e92] text-base whitespace-nowrap">
              © {year} Clarix Education. All rights reserved.
            </p>
            <div className="h-3 w-px bg-[#767e92] opacity-50"></div>
            <Link
              href="#"
              className="font-poppins font-normal leading-5 relative shrink-0 text-[#767e92] text-base whitespace-nowrap hover:text-[#513392] transition-colors"
            >
              Privacy Policy
            </Link>
            <div className="h-3 w-px bg-[#767e92] opacity-50"></div>
            <Link
              href="#"
              className="font-poppins font-normal leading-5 relative shrink-0 text-[#767e92] text-base whitespace-nowrap hover:text-[#513392] transition-colors"
            >
              Terms & Conditions
            </Link>
            <div className="h-3 w-px bg-[#767e92] opacity-50"></div>
            <Link
              href="#"
              className="font-poppins font-normal leading-5 relative shrink-0 text-[#767e92] text-base whitespace-nowrap hover:text-[#513392] transition-colors"
            >
              Disclaimer
            </Link>
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-[26px] items-center relative shrink-0">
            {/* Facebook */}
            <a
              href="#"
              className="relative shrink-0 size-5 hover:opacity-70 transition-opacity"
              aria-label="Facebook"
            >
              <img
                alt="Facebook"
                className="block max-w-none size-full"
                src="/icon/darkfacebook.svg"
              />
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              className="relative shrink-0 size-5 hover:opacity-70 transition-opacity"
              aria-label="LinkedIn"
            >
              <img
                alt="LinkedIn"
                className="block max-w-none size-full"
                src="/icon/greylinked.svg"
              />
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="relative shrink-0 size-5 hover:opacity-70 transition-opacity"
              aria-label="Instagram"
            >
              <img
                alt="Instagram"
                className="block max-w-none size-full"
                src="/icon/greyinstagram.svg"
              />
            </a>

            {/* YouTube */}
            <a
              href="#"
              className="relative shrink-0 size-5 hover:opacity-70 transition-opacity"
              aria-label="YouTube"
            >
              <img
                alt="YouTube"
                className="block max-w-none size-full"
                src="/icon/greyyoutube.svg"
              />
            </a>

            {/* Twitter/X */}
            <a
              href="#"
              className="relative shrink-0 size-5 hover:opacity-70 transition-opacity"
              aria-label="Twitter"
            >
              <img
                alt="Twitter"
                className="block max-w-none size-full"
                src="/icon/greytwitter.svg"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
