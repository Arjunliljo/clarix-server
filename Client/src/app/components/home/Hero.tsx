"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  ChevronDownIcon,
  SearchIcon,
  BellIcon,
  ChevronRightIcon,
  UserIcon,
  GraduationCapIcon,
  OpenBookIcon,
  DocIcon,
  TrophyIcon,
  BranchIcon,
  ReviewsIcon,
} from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import ExplorePopover from "@/components/common/ExplorePopover";
import AboutPopover from "@/components/common/AboutPopover";
import NotificationsDrawer from "@/components/common/NotificationsDrawer";
import { useAppSelector } from "@/global/redux/hooks";
import { Edit, Edit2, Flame } from "lucide-react";
import { useCmsHomepage } from "@/hooks/cms/useCmsHomepage";

const ProfilePopover = dynamic(
  () => import("@/components/common/ProfilePopover"),
  { ssr: false }
);

const FALLBACK_BG_IMAGES = [
  "https://marketlube-website-assets.s3.ap-south-1.amazonaws.com/clarix/hero/clarixhero.png",
  "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2100&auto=format&fit=crop",
];

export default function Hero() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const popularSearches = [
    "Computer Science Engineering",
    "MBA in Marketing",
    "Medical Colleges in Delhi",
    "B.Tech in Artificial Intelligence",
  ];

  const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
  const { hero, heroImages } = useCmsHomepage();
  const backgroundImages = heroImages.length ? heroImages : FALLBACK_BG_IMAGES;

  const isHeroEnabled = hero?.enabled ?? true;
  const badgeText =
    hero?.subHeadline?.trim() || "Verified by 100K+ Students";
  const heroHeading =
    hero?.headline?.trim() || "Discover Colleges That Match Your Goals";
  const primaryCtaText =
    hero?.PrimaryCtaText?.trim() || "Start Exploring";
  const primaryCtaLink =
    hero?.PrimaryCtaLink?.trim() || "/colleges";

  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    if (currentBg >= backgroundImages.length) {
      setCurrentBg(0);
    }
  }, [backgroundImages.length, currentBg]);

  useEffect(() => {
    if (backgroundImages.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const tabs = [
    { name: "Colleges", icon: GraduationCapIcon, onclick: () => router.push("/colleges") },
    { name: "Admissions", icon: OpenBookIcon, onclick: () => router.push("/admissions") },
    { name: "Exams", icon: DocIcon, onclick: () => router.push("/exams") },
    { name: "Scholarships", icon: TrophyIcon, onclick: () => router.push("/scholarships") },
    { name: "Compare", icon: BranchIcon, onclick: () => router.push("/colleges/compare") },
    { name: "Reviews", icon: Edit2, onclick: () => router.push("/review") },
  ];

  return (
    <section className="relative w-full h-[640px] overflow-hidden flex flex-col">
      {/* Background Carousel with Overlay */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentBg ? "opacity-100" : "opacity-0"
              }`}
          >
            <Image
              src={src}
              alt={`University Campus ${idx + 1}`}
              fill
              priority={idx === 0}
              className="object-cover transition-transform duration-[10000ms] ease-linear scale-110"
              style={{
                transform: idx === currentBg ? "scale(1)" : "scale(1.1)",
              }}
            />
          </div>
        ))}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(180deg, rgba(16, 12, 42, 0.40) 0%, rgba(16, 12, 42, 0.20) 100%)"
          }}
        />
      </div>

      <ContentWrapper className="relative z-20 w-full h-full flex flex-col px-4 sm:px-6 md:px-0 !mt-0">
        {/* Navigation Bar */}
        <header className="w-full flex items-center justify-between py-6 gap-4">
          {/* Logo & Explore */}
          <div className="flex items-center gap-8 xl:gap-12 shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/clarixlogo.svg"
                alt="Clarix Education"
                width={130}
                height={50}
                className="h-auto"
              />
            </Link>

            <ExplorePopover>
              <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-white/90 hover:text-white transition-colors cursor-pointer group/explore">
                <span className="font-helvetica text-[16px] font-medium tracking-[-0.32px]">Explore</span>
                <ChevronDownIcon
                  width={18}
                  height={18}
                  fill="white"
                  className="transition-transform group-data-[state=open]:rotate-180"
                />
              </button>
            </ExplorePopover>
          </div>

          {/* Search Bar - Desktop */}
          <motion.form
            ref={searchRef}
            onSubmit={handleSearch}
            layout
            initial={false}
            animate={isSearchOpen ? "open" : "closed"}
            className="hidden lg:flex flex-col absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-[650px] z-50 overflow-hidden"
            variants={{
              open: {
                backgroundColor: "#ffffff",
                borderRadius: "24px",
                borderColor: "rgba(255,255,255,0)",
                boxShadow: "0px 8px 32px rgba(0,0,0,0.12)",
              },
              closed: {
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                borderRadius: "100px",
                borderColor: "rgba(255, 255, 255, 0.8)",
                boxShadow: "0px 4px 24px rgba(0,0,0,0.15)",
              }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ backdropFilter: "blur(5px)" }}
          >
            <motion.div layout="position" className={`flex items-center gap-3 px-5 h-11 w-full ${isSearchOpen ? 'border-b border-gray-100' : ''}`}>
              <SearchIcon
                width={18}
                height={18}
                fill={isSearchOpen ? "#6B7280" : "white"}
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges, courses, exams, or scholarships.."
                className={`flex-1 bg-transparent text-[14px] font-helvetica focus:outline-none ${isSearchOpen ? 'text-gray-900 placeholder:text-gray-400' : 'text-white placeholder:text-white/80'}`}
              />
            </motion.div>

            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="px-5 overflow-hidden"
                >
                  <div className="py-4 flex flex-col gap-4">
                    <div>
                      <h3 className="text-[#6B7280] text-[14px] font-medium mb-3">Popular Searches</h3>
                      <div className="flex flex-col gap-2">
                        {popularSearches.map((term, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setSearchQuery(term)}
                            className="flex items-center gap-3 text-left group p-2 hover:bg-gray-50 rounded-lg transition-colors -mx-2"
                          >
                            <Flame className="w-4 h-4 text-orange-500" />
                            <span className="text-[#374151] text-[15px] group-hover:text-[#513392] transition-colors">
                              {term}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>

          {/* Right Action Items */}
          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <nav className="hidden xl:flex items-center gap-6">
              <Link
                href="/blog"
                className="text-white/90 hover:text-white text-[16px] font-medium font-helvetica tracking-[-0.02em] transition-colors"
              >
                Blog
              </Link>

              <AboutPopover>
                <button className="flex items-center gap-2 text-white/90 hover:text-white text-[16px] font-medium font-helvetica tracking-[-0.02em] transition-colors cursor-pointer group/about">
                  <span>About</span>
                  <ChevronDownIcon
                    width={18}
                    height={18}
                    fill="white"
                    className="transition-transform group-data-[state=open]:rotate-180"
                  />
                </button>
              </AboutPopover>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              {/* Notifications */}
              <button
                type="button"
                onClick={() => setIsNotificationsOpen(true)}
                className="relative p-2 text-white/90 hover:text-white transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <BellIcon width={24} height={24} fill="white" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#E11D48] rounded-full border border-white/20" />
              </button>

              {/* Login / Profile */}
              {!isLoggedIn ? (
                <Link
                  href="/login"
                  className="hidden sm:inline-block text-white/90 hover:text-white text-[16px] font-medium font-helvetica transition-colors"
                >
                  Login
                </Link>
              ) : (
                <ProfilePopover>
                  <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 border border-white/50 rounded-full px-4 py-2 transition-colors cursor-pointer">
                    <UserIcon width={20} height={20} fill="white" />
                    <ChevronDownIcon width={16} height={16} fill="white" />
                  </button>
                </ProfilePopover>
              )}

              {/* CTA Button */}
              <Link
                href="/signup"
                className="group flex items-center gap-3 bg-white hover:bg-gray-50 text-[#513392] rounded-[40px] px-2 py-2 pl-4 transition-all shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
              >
                <span className="text-[14px] sm:text-[16px] font-bold font-helvetica leading-none">Start Free</span>
                <div className="bg-[#513392] p-1.5 rounded-full text-white transition-transform group-hover:translate-x-0.5">
                  <ChevronRightIcon width={20} height={20} fill="white" />
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Main Content */}
        <div className="flex-1 flex flex-col items-center justify-end pb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out fill-mode-forwards">
          {isHeroEnabled && (
            <>
              {/* Verified Badge */}
              <div className="mb-6 rounded-[30px] border border-white/50 bg-white/20 backdrop-blur-[42px] px-5 py-1.5 shadow-[0_4px_4px_rgba(0,0,0,0.05)] hover:bg-white/30 transition-colors cursor-default">
                <p className="font-poppins text-[12px] leading-[20px] text-white whitespace-nowrap font-medium">
                  {badgeText}
                </p>
              </div>

              {/* Headline */}
              <h1 className="text-white font-helvetica text-[36px] md:text-[48px] font-medium leading-tight tracking-[-1.2px] text-center mb-10 transition-all max-w-[600px] mx-auto">
                {heroHeading}
              </h1>
            </>
          )}

          {/* Floating Tabs Bar */}
          <div className="bg-white border-[6px] border-white/24 rounded-[16px] mb-6 flex items-center justify-center w-full max-w-[800px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] py-1">
            <div className="bg-[#F6F7FF] rounded-[30px] p-2 flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full ">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={tab.onclick}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-[40px] transition-all whitespace-nowrap cursor-pointer text-[#162447] hover:bg-[#513392] hover:text-white hover:shadow-[0px_1px_4px_rgba(0,0,0,0.05)]"
                >
                  <tab.icon
                    width={16}
                    height={16}
                    fill="currentColor"
                    className="shrink-0"
                  />
                  <span className="font-poppins text-[14px] font-regular">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Primary CTA Button */}
          <button
            onClick={() => router.push(primaryCtaLink)}
            className="group flex items-center gap-4 bg-[#513392] hover:bg-[#412876] text-white rounded-[40px] px-6 py-3 transition-all shadow-[0_8px_24px_rgba(81,51,146,0.3)] hover:shadow-[0_12px_32px_rgba(81,51,146,0.4)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span className="text-[16px] font-semibold font-poppins">{primaryCtaText}</span>
            <div className="bg-white p-1 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
              <ChevronRightIcon width={20} height={20} fill="#513392" />
            </div>
          </button>
        </div>

        {/* Carousel Indicators (Dots/Dashes) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {backgroundImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBg(idx)}
              className={`h-1 transition-all duration-300 rounded-full cursor-pointer ${idx === currentBg
                ? "w-10 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                : "w-6 bg-white/40 hover:bg-white/60"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </ContentWrapper>

      <NotificationsDrawer
        open={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />
    </section>
  );
}
