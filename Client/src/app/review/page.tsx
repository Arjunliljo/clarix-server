"use client";

import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import CollegeDetails from "./components/CollegeDetails";
import ReviewSection from "./components/ReviewSection";
import { Save, Loader2 } from "lucide-react"; // Added Loader2
import { useState } from "react";
import { useCreateReview } from "@/hooks/review/useCreateReview";

export default function Review() {
    const [formData, setFormData] = useState({
        userName: "",
        collegeName: "",
        city: "",
        course: "",
        content: "",
        userAvatar: null as File | null,
    });

    const { mutate: createReview, isPending } = useCreateReview();

    const handleSubmit = () => {
        const data = new FormData();
        data.append("userName", formData.userName);
        if (formData.collegeName) data.append("collegeName", formData.collegeName);
        if (formData.city) data.append("city", formData.city);
        if (formData.course) data.append("course", formData.course);
        data.append("content", formData.content);
        data.append("reviewType", "College");
        if (formData.userAvatar) {
            data.append("userAvatar", formData.userAvatar);
        }

        createReview(data, {
            onSuccess: () => {
                setFormData({
                    userName: "",
                    collegeName: "",
                    city: "",
                    course: "",
                    content: "",
                    userAvatar: null,
                });
            }
        });
    };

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
                    <CollegeDetails formData={formData} setFormData={setFormData} />
                    <ReviewSection formData={formData} setFormData={setFormData} />

                    {/* Buttons */}
                    <div className="flex gap-[20px] items-center justify-end mt-4">
                        <button
                            className="flex items-center justify-center gap-[10px] w-[248px] h-[50px] rounded-[60px] border border-[#513392] bg-white hover:bg-[#f9f9f9] transition-colors"
                            onClick={handleSubmit} // Both save/submit do same for now
                            disabled={isPending}
                        >
                            <Save className="w-5 h-5 text-[#513392]" />
                            <span className="font-poppins text-[16px] text-[#513392] leading-[20px]">
                                Save as Draft
                            </span>
                        </button>
                        <button
                            className="flex items-center justify-center w-[248px] h-[50px] rounded-[60px] bg-[#513392] hover:opacity-100 transition-opacity disabled:opacity-70"
                            onClick={handleSubmit}
                            disabled={isPending}
                        >
                            {isPending ? (
                                <Loader2 className="w-5 h-5 text-white animate-spin" />
                            ) : (
                                <span className="font-poppins text-[16px] text-white leading-[20px]">
                                    Submit Review
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
