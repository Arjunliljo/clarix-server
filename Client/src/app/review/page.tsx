"use client";

import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import CollegeDetails from "./components/CollegeDetails";
import ReviewSection from "./components/ReviewSection";
import { Save } from "lucide-react";

export default function Review() {
    return (
        <div className="flex flex-col gap-2 justify-center items-center mt-10 px-4 pb-20">
            <SectionHeading
                title="Share Your College Experience"
                className=""
            />
            <SectionDescription>
                Your honest review helps thousands of students make better decisions.
            </SectionDescription>

            {/* form */}
            <div className="w-full max-w-[960px] mt-8">
                <div className="flex flex-col gap-6">
                    <CollegeDetails />
                    <ReviewSection />

                    {/* Buttons */}
                    <div className="flex gap-[20px] items-center justify-end mt-4">
                        <button className="flex items-center justify-center gap-[10px] w-[248px] h-[50px] rounded-[60px] border border-[#513392] bg-white hover:bg-[#f9f9f9] transition-colors">
                            <Save className="w-5 h-5 text-[#513392]" />
                            <span className="font-poppins text-[16px] text-[#513392] leading-[20px]">
                                Save as Draft
                            </span>
                        </button>
                        <button className="flex items-center justify-center w-[248px] h-[50px] rounded-[60px] bg-[#513392] opacity-40 hover:opacity-100 transition-opacity">
                            <span className="font-poppins text-[16px] text-white leading-[20px]">
                                Submit Review
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
