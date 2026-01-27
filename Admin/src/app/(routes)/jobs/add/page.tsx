"use client";

import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ChevronLeft, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import JobSidebar from "./(components)/common/JobSidebar";
import JobFormFooter from "./(components)/common/JobFormFooter";
import { tabs } from "./data/data";
import JobDetails from "./(components)/JobDetails/JobDetails";
import About from "./(components)/About/About";
import QA from "./(components)/Q&A/QA";
import { useAddJob } from "@/src/servicesHooks/jobHooks/useAddJob";
import { toast } from "sonner";
import { FAQItem } from "@/src/servicesHooks/jobHooks/types/jobHooksType";

export default function AddJobPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const jobId = searchParams.get("id");
    const [activeTab, setActiveTab] = useState("Job details");

    const { addJob, isPending } = useAddJob();

    const [formData, setFormData] = useState({
        jobTitle: "",
        companyName: "",
        jobType: "",
        location: "",
        salaryMin: "",
        salaryMax: "",
        salaryUnit: "LPA",
        companyWebsite: "",
        employeeSize: "",
        industry: "",
        shortDescription: "",
        aboutJob: "",
        aboutYou: "",
        aboutRole: "",
        faqs: [
            { question: "", answer: "" },
            { question: "", answer: "" },
            { question: "", answer: "" },
        ],
    });

    const handleInputChange = (field: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleFaqChange = (index: number, field: 'question' | 'answer', value: string) => {
        const updatedFaqs = [...formData.faqs];
        updatedFaqs[index][field] = value;
        setFormData((prev) => ({
            ...prev,
            faqs: updatedFaqs,
        }));
    };

    const currentTabIndex = tabs.indexOf(activeTab);
    const isFirstTab = currentTabIndex === 0;
    const isLastTab = currentTabIndex === tabs.length - 1;

    const handleNext = () => {
        if (!isLastTab) {
            setActiveTab(tabs[currentTabIndex + 1]);
        } else {
            // Submit form
            const payload = {
                jobTitle: formData.jobTitle,
                companyName: formData.companyName,
                jobType: formData.jobType as any,
                location: formData.location,
                salary: {
                    min: parseFloat(formData.salaryMin),
                    max: parseFloat(formData.salaryMax),
                    unit: formData.salaryUnit as any,
                },
                companyWebsite: formData.companyWebsite,
                employeeSize: formData.employeeSize,
                industry: formData.industry,
                shortDescription: formData.shortDescription,
                aboutJob: formData.aboutJob,
                aboutYou: formData.aboutYou.split('\n').filter(item => item.trim()),
                aboutRole: formData.aboutRole.split('\n').filter(item => item.trim()),
                faqs: formData.faqs.filter(faq => faq.question && faq.answer) as FAQItem[],
            };

            addJob(payload, {
                onSuccess: () => {
                    toast.success("Job posted successfully!");
                    router.push("/jobs");
                },
                onError: (error: any) => {
                    toast.error(error?.response?.data?.message || "Failed to post job.");
                },
            });
        }
    };

    const handleBack = () => {
        if (!isFirstTab) {
            setActiveTab(tabs[currentTabIndex - 1]);
        }
    };

    return (
        <div className="flex flex-col h-full gap-6 ">
            <div className="flex items-start px-1">
                <div
                    className="flex items-center justify-start mb-1 cursor-pointer w-8 h-8 rounded-full hover:bg-gray-100"
                    onClick={() => router.back()}
                >
                    <ChevronLeft className="text-black" />
                </div>

                <SectionHeading
                    title={jobId ? "Edit Job" : "Add New Job"}
                    description="Post a new job opportunity for students"
                />
            </div>

            <div className="flex flex-1 rounded-xl border border-black/10 bg-white overflow-hidden">
                <JobSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                    <div className="flex-1 p-6 overflow-y-auto">
                        {activeTab === "Job details" && (
                            <JobDetails formData={formData} onUpdate={handleInputChange} />
                        )}
                        {activeTab === "About" && (
                            <About formData={formData} onUpdate={handleInputChange} />
                        )}
                        {activeTab === "Q&A" && (
                            <QA formData={formData} onFaqChange={handleFaqChange} />
                        )}
                    </div>

                    <div className="sticky bottom-0 border-t border-black/10 px-6 bg-white shrink-0">
                        <JobFormFooter
                            onBack={handleBack}
                            onNext={handleNext}
                            isFirstTab={isFirstTab}
                            isLastTab={isLastTab}
                            isLoading={isPending}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}