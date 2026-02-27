"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, GitCompareArrows } from "lucide-react";
import CollegeCard from "@/components/common/Cards/collageCard";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import GridWrapper from "@/components/Ui/GridWrapper";
import Pagination from "@/components/Ui/Pagination";
import FAQ from "@/app/components/common/FAQ";
import { useSearchParams } from "next/navigation";
import { useColleges } from "@/hooks/college/useColleges";
import { useCmsCollegesPage } from "@/hooks/cms/useCmsCollegesPage";
import { useSavedItems } from "@/hooks/useSavedItems";
import Loader from "@/components/common/Loader";

export default function CollegesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const stream = searchParams.get("stream") || undefined;
  const city = searchParams.get("city") || undefined;

  const { colleges, pagination, isLoading, error } = useColleges({
    page: currentPage,
    limit: itemsPerPage,
    stream: stream,
    city: city,
  });

  const totalPages = pagination?.totalPages || 1;

  const [selectedColleges, setSelectedColleges] = useState<any[]>([]);

  const handleToggleCompare = (college: any) => {
    setSelectedColleges((prev) => {
      const exists = prev.find((item) => item._id === college._id);

      // Remove if already selected
      if (exists) {
        return prev.filter((item) => item._id !== college._id);
      }

      // Limit to max 4 colleges
      if (prev.length >= 4) {
        return prev;
      }

      return [...prev, college];
    });
  };

  const handleRemoveFromBar = (id: string) => {
    setSelectedColleges((prev) => prev.filter((item) => item._id !== id));
  };

  const handleClearAll = () => {
    setSelectedColleges([]);
  };

  const handleCompareNow = () => {
    router.push("/colleges/compare");
  };

  const { savedItems, toggleSavedItem } = useSavedItems();

  const currentItems = colleges?.map((college) => (
    <CollegeCard
      key={college._id}
      college={college}
      onToggleCompare={handleToggleCompare}
      isSelectedForCompare={selectedColleges.some(
        (item) => item._id === college._id
      )}
      isFavorite={savedItems.colleges?.some((c: any) => c._id === college._id)}
      onToggleFavorite={() => toggleSavedItem({ itemId: college._id, itemType: 'colleges' })}
    />
  ));

  const { heroSection } = useCmsCollegesPage();

  return (
    <ContentWrapper>
      {heroSection?.enabled && (
        <section className="space-y-3 max-w-[38rem]  md:px-0">
          <SectionHeading title={heroSection?.primaryHeadline || ""} />
          <SectionDescription className="max-w-[35rem]">
            {heroSection?.subHeadline || ""}
          </SectionDescription>
        </section>
      )}
      {isLoading ? (
        <Loader fullPage label="Loading colleges..." />
      ) : error ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-[#ff4b4b] font-helvetica font-medium">Failed to load colleges. Please try again later.</p>
        </div>
      ) : (
        <>
          <GridWrapper colsDesktop={4} className="mt-8">
            {currentItems}
          </GridWrapper>

          <div className="w-full flex justify-center mt-12 mb-8">
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
      {/* <FAQ /> */}

      {/* Bottom compare bar */}
      {selectedColleges.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-0 pb-0">
          <div className="w-full rounded-t-[24px] bg-white shadow-[0_-18px_40px_rgba(0,0,0,0.12)] border-t border-[#f0f2ff] px-4 py-3 md:px-8 md:py-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6 max-w-[1750px] mx-auto">
              <div className="flex-1 min-w-0">
                <p className="font-helvetica text-xs md:text-sm text-[#767e92] mb-2">
                  Your Compared Colleges ({selectedColleges.length}/4)
                </p>
                <div className="flex flex-wrap gap-3">
                  {selectedColleges.map((college) => (
                    <div
                      key={college._id}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-[#f7f8ff] px-4 py-3 shadow-sm min-w-[260px]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-[40px] h-[40px] rounded-xl overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.06)] flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={college?.logo}
                            alt={college?.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-helvetica text-sm md:text-base font-semibold text-[#162447] max-w-[180px] truncate">
                            {college?.name}
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 font-helvetica text-xs md:text-sm text-[#767e92] max-w-[190px] truncate">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5 text-[#a4acc4]"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10z" />
                              <circle cx="12" cy="11" r="2.4" />
                            </svg>
                            {college?.city}, {college?.state}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromBar(college._id)}
                        className="ml-1 text-[#162447] hover:text-[#0e1630] transition-colors"
                      >
                        <X className="" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-6">
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="font-helvetica text-sm md:text-base text-[#ff4b4b] hover:text-[#e73b3b]"
                >
                  Clear all ✕
                </button>
                <button
                  type="button"
                  onClick={handleCompareNow}
                  disabled={selectedColleges.length < 2}
                  className={`inline-flex items-center justify-center gap-3 rounded-full px-10 py-3 text-base font-helvetica font-medium transition-colors shadow-sm ${selectedColleges.length >= 2
                    ? "bg-[#513392] text-white hover:bg-[#3d2770]"
                    : "bg-[#f5eefe] text-[#b9a5f0] cursor-not-allowed"
                    }`}
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/40">
                    <GitCompareArrows className="h-4 w-4" />
                  </span>
                  Compare Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <FAQ />
    </ContentWrapper>
  );
}
