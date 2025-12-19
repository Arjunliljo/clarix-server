import Link from "next/link";
import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import Contact from "./common/Contact/Contact";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 text-[#162447] bg-[#f6f7ff]">
      <ContentWrapper className="!px-0">
        <Contact/>
  
       
        {/* CTA band */}
        <div className="">
          <div className="relative h-[580px] overflow-hidden rounded-[30px] bg-[url('/images/footer-bg.png')] bg-cover bg-bottom px-6 py-14 text-center text-white sm:px-10 sm:py-16 lg:py-20">
            <div className="relative flex  flex-col items-center gap-6">
              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-7xl">
                Ready to Find Your
                <br className="hidden sm:block" /> Perfect College?
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
                Join thousands of students who found their dream college through
                <span className="font-medium"> Clarix Education.</span>
              </p>

              <div className="mt-6 flex justify-center">
                <Button
                  variant="secondaryRound"
                  size="lg"
                  className="gap-4 border border-[#c6abff] bg-white text-[#513392] shadow-[0_14px_40px_rgba(0,0,0,0.25)] sm:px-8 sm:text-base"
                >
                  <span>Start Your Search</span>
                  <ArrowRightIcon width={24} height={24} fill="#513392" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div className="mt-10 bg-[#f6f7ff]">
          <div className=" px-4 py-10 sm:px-6 sm:py-12 lg:px-0">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
              {/* Logo / brand */}
              <div className="lg:w-56">
                <Link href="/" className="inline-flex flex-col gap-1">
                  <span className="text-2xl font-semibold tracking-tight text-[#513392]">
                    clarix
                  </span>
                  <span className="text-xs font-medium tracking-[0.22em] text-[#767e92] uppercase">
                    Education
                  </span>
                </Link>
                <p className="mt-4 text-sm text-[#767e92]">
                  Smart guidance to help you compare colleges, explore courses,
                  and make confident career decisions.
                </p>
              </div>

              {/* Link columns */}
              <div className="grid flex-1 grid-cols-2 gap-x-10 gap-y-8 text-sm sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Explore Colleges
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link href="/colleges" className="hover:text-[#513392]">
                        Top Colleges in India
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/colleges?stream=engineering"
                        className="hover:text-[#513392]"
                      >
                        Engineering Colleges
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/colleges?stream=medical"
                        className="hover:text-[#513392]"
                      >
                        Medical Colleges
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/colleges?stream=management"
                        className="hover:text-[#513392]"
                      >
                        Management Colleges
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/colleges?stream=law"
                        className="hover:text-[#513392]"
                      >
                        Law Colleges
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Colleges by State
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Colleges by City
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Courses
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link
                        href="/courses/btech"
                        className="hover:text-[#513392]"
                      >
                        B.Tech
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/mba"
                        className="hover:text-[#513392]"
                      >
                        MBA
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/bba"
                        className="hover:text-[#513392]"
                      >
                        BBA
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/bca"
                        className="hover:text-[#513392]"
                      >
                        BCA
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/courses/bsc"
                        className="hover:text-[#513392]"
                      >
                        B.Sc
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        M.Tech
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        LLB
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Exams
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link
                        href="/exams/jee-main"
                        className="hover:text-[#513392]"
                      >
                        JEE Main
                      </Link>
                    </li>
                    <li>
                      <Link href="/exams/neet" className="hover:text-[#513392]">
                        NEET
                      </Link>
                    </li>
                    <li>
                      <Link href="/exams/cat" className="hover:text-[#513392]">
                        CAT
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/exams/cuet-ug"
                        className="hover:text-[#513392]"
                      >
                        CUET UG
                      </Link>
                    </li>
                    <li>
                      <Link href="/exams/gate" className="hover:text-[#513392]">
                        GATE
                      </Link>
                    </li>
                    <li>
                      <Link href="/exams/clat" className="hover:text-[#513392]">
                        CLAT
                      </Link>
                    </li>
                    <li>
                      <Link href="/exams/nift" className="hover:text-[#513392]">
                        NIFT
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Admissions
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        UG Admissions
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        PG Admissions
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Application Deadlines
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Cut-Off Announcements
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Scholarships
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link
                        href="/scholarships"
                        className="hover:text-[#513392]"
                      >
                        Merit-Based Scholarships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Need-Based Scholarships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Government Scholarships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        State Scholarships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Women Scholarships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Find Scholarships for You
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Opportunities
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link
                        href="/jobs-internships"
                        className="hover:text-[#513392]"
                      >
                        Jobs &amp; Internships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Campus Placements
                      </Link>
                    </li>
                    <li>
                      <Link href="/career-hub" className="hover:text-[#513392]">
                        Career Paths
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Salary Insights
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Resume Tips
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Interview Guidance
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    For Institutions
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Claim Your College
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Update College Information
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Post Jobs &amp; Internships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Manage Placements
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Advertising &amp; Partnerships
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Counsellor Dashboard
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#767e92]">
                    Resources
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[#162447]">
                    <li>
                      <Link href="/blog" className="hover:text-[#513392]">
                        College Rankings
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Exam Preparation Tips
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Scholarship Guides
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Admission Alerts
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Career Roadmaps
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Latest News &amp; Updates
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-[#513392]">
                        Calculators
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Subscribe pill */}
            <div className="mt-10">
              <form className="flex flex-col gap-3 rounded-full border border-[#9361ff33] bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-transparent text-sm text-[#162447] placeholder:text-[#767e92] focus:outline-none"
                />
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full bg-[#513392] px-6 py-2 text-sm font-medium text-white hover:bg-[#412874]"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Bottom bar */}
            <div className="mt-8 border-t border-[#dde0ff] pt-6 text-xs text-[#767e92]">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <span>© {year} Clarix Education. All rights reserved.</span>
                  <span className="hidden text-[#c0c4da] md:inline">|</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/privacy-policy"
                      className="hover:text-[#513392]"
                    >
                      Privacy Policy
                    </Link>
                    <span className="hidden text-[#c0c4da] md:inline">|</span>
                    <Link href="/terms" className="hover:text-[#513392]">
                      Terms &amp; Conditions
                    </Link>
                    <span className="hidden text-[#c0c4da] md:inline">|</span>
                    <Link href="/disclaimer" className="hover:text-[#513392]">
                      Disclaimer
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-[11px] font-medium text-[#767e92]">
                  <a
                    href="#"
                    aria-label="Visit Clarix on Facebook"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#513392] shadow-sm hover:bg-[#f0ebff]"
                  >
                    F
                  </a>
                  <a
                    href="#"
                    aria-label="Visit Clarix on LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#513392] shadow-sm hover:bg-[#f0ebff]"
                  >
                    in
                  </a>
                  <a
                    href="#"
                    aria-label="Visit Clarix on Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#513392] shadow-sm hover:bg-[#f0ebff]"
                  >
                    IG
                  </a>
                  <a
                    href="#"
                    aria-label="Visit Clarix on X"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#513392] shadow-sm hover:bg-[#f0ebff]"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </footer>
  );
}
