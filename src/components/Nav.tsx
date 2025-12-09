"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/colleges", label: "Colleges", hasDropdown: true },
  { href: "/courses", label: "Courses", hasDropdown: true },
  { href: "/exams", label: "Exams", hasDropdown: true },
  { href: "/scholarships", label: "Scholarships", hasDropdown: true },
  { href: "/jobs-internships", label: "Jobs & Internships", hasDropdown: true },
  { href: "/blog", label: "Blog", hasDropdown: false },
  { href: "/about", label: "About", hasDropdown: true },
  { href: "/community", label: "Community", hasDropdown: false },
];

export default function Nav() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header
      className={`${
        isHomePage
          ? "absolute top-0 left-0 right-0 z-50 bg-transparent"
          : "border-b border-white/10 bg-gradient-to-r from-[#0e1a55] via-[#11307c] to-[#0e1a55]"
      } text-white transition-all duration-300`}
    >
      <div className="mx-auto flex max-w-[1536px] flex-wrap items-center justify-between gap-4 px-2 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/clarixlogo.svg"
            alt="Clarix Education"
            width={130}
            height={50}
            className="h-auto"
          />
        </Link>
        <nav className="hidden lg:flex flex-wrap items-center gap-6 font-helvetica">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-all flex items-center gap-1 px-3 py-2 relative font-helvetica ${
                  isActive
                    ? "text-blue-300 border border-blue-300"
                    : "text-white hover:text-blue-300"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-blue-300"></span>
                )}
                {link.hasDropdown && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className={isActive ? "text-blue-300" : "text-white"}
                  >
                    <path
                      d="M8.99949 9.87831L12.7118 6.16602L13.7725 7.22667L8.99949 11.9997L4.22656 7.22667L5.28722 6.16602L8.99949 9.87831Z"
                      fill="currentColor"
                    />
                  </svg>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Search"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <Link
            href="/login"
            className="text-sm font-medium transition-colors hover:text-blue-300"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 bg-white text-[#513392] rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Start Free &gt;
          </Link>
        </div>
      </div>
    </header>
  );
}
