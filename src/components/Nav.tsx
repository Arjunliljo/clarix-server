"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
const navLinks = [
  { href: "/blog", label: "Blog", hasDropdown: false },
  { href: "/about", label: "About", hasDropdown: true },
  { href: "/community", label: "Community", hasDropdown: false },
];

export default function Nav() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <header
      className={`${
        isHomePage
          ? "absolute top-0 left-0 right-0 z-50 bg-linear-to-b from-[#0b0f2f2d]/90 via-[#0b0f2f32]/60 to-transparent"
          : "border-b border-white/10 bg-linear-to-r from-[#0e1a55] via-[#11307c] to-[#0e1a55] backdrop-blur-xl"
      } text-white transition-all duration-300`}
    >
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 py-4 ">
        {/* Left section: logo + Explore */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/clarixlogo.svg"
              alt="Clarix Education"
              width={130}
              height={50}
              className="h-auto"
            />
          </Link>
          <button className="hidden md:inline-flex items-center gap-1 rounded-[999px] px-4 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">
            <span className="font-helvetica tracking-[-0.02em]">Explore</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M8.99949 9.87831L12.7118 6.16602L13.7725 7.22667L8.99949 11.9997L4.22656 7.22667L5.28722 6.16602L8.99949 9.87831Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        {/* Center section: search input (desktop only, matches hero search input) */}
        <form
          className="hidden lg:flex min-w-[420px] max-w-[650px] flex-1 items-center gap-3 rounded-full border border-white/60 bg-white/10 px-5 py-2 text-sm text-white/80 backdrop-blur-lg shadow-[0_6px_24px_rgba(0,0,0,0.25)]"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
              fill="white"
            />
          </svg>
          <input
            type="search"
            name="q"
            className="w-full bg-transparent text-sm leading-5 text-white placeholder:text-white/70 focus:outline-none"
            placeholder="Search colleges, courses, exams, or scholarships…"
            aria-label="Search colleges, courses, exams, or scholarships"
          />
        </form>

        {/* Right section: links + profile + cta */}
        <div className="flex items-center gap-4">
          <nav className="hidden lg:flex items-center gap-4 font-helvetica">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex items-center gap-1 px-2 py-1 text-sm font-medium tracking-[-0.02em] transition-colors ${
                    isActive ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 18 18"
                      fill="none"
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

          {/* profile / notification icon */}
          <button
            type="button"
            className="hidden sm:flex relative items-center justify-center p-[8px] cursor-pointer"
            aria-label="Notifications"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M22 20H2V18H3V11.0314C3 6.04348 7.02944 2 12 2C16.9706 2 21 6.04348 21 11.0314V18H22V20ZM5 18H19V11.0314C19 7.14806 15.866 4 12 4C8.13401 4 5 7.14806 5 11.0314V18ZM9.5 21H14.5C14.5 22.3807 13.3807 23.5 12 23.5C10.6193 23.5 9.5 22.3807 9.5 21Z"
                fill="white"
              />
            </svg>
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <Link
            href="/login"
            className="hidden text-sm font-medium text-white/90 transition-colors hover:text-white sm:inline"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="inline-flex items-center gap-3 rounded-[40px] border-2 border-[rgba(255,255,255,0.23)] bg-white px-[2px] py-[2px] pl-[10px] text-sm font-medium text-[#513392] shadow-[0_2px_1px_rgba(255,255,255,0.2)] transition hover:bg-gray-100"
          >
            <span className="font-['Poppins',system-ui,sans-serif] leading-5">
              Start Free
            </span>
            <span className="inline-flex items-center justify-center rounded-full bg-[#513392] p-1.5 border border-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12H19"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 6L19 12L13 18"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
