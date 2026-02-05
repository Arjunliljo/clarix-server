"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/src/components/common/PageHeader";
import HeroSection from "./(components)/HeroSection";
import SecondSection from "./(components)/SecondSection";
import ThirdSection from "./(components)/ThirdSection";
import {
    CareersPageState,
    INITIAL_CAREERS_PAGE_STATE,
    JobItem,
} from "./types";
import { useCMSCareersPage } from "@/src/servicesHooks/contentHooks/careerspage/useCareersPage";
import { useUpdateCMSCareersPage } from "@/src/servicesHooks/contentHooks/careerspage/useCMSCareersPage";

export default function CareersPage() {
    const [data, setData] = useState<CareersPageState>(INITIAL_CAREERS_PAGE_STATE);

    const { data: cmsResponse } = useCMSCareersPage();
    const { updateCMSCareersPage } = useUpdateCMSCareersPage();

    useEffect(() => {
        if (!cmsResponse?.data) return;

        const api = cmsResponse.data as any;

        const mapped: CareersPageState = {
            heroSection: {
                enabled: api.heroSection?.enabled ?? true,
                primaryHeadline: api.heroSection?.primaryHeadline ?? "",
                subHeadline: api.heroSection?.subHeadline ?? "",
            },
            secondSection: {
                enabled: api.secondSection?.enabled ?? true,
                primaryHeadline: api.secondSection?.primaryHeadline ?? INITIAL_CAREERS_PAGE_STATE.secondSection.primaryHeadline,
                paragraph: api.secondSection?.paragraph ?? "",
                images: api.secondSection?.images ?? [],
            },
            jobs: api.jobs ?? [],
        };

        setData(mapped);
    }, [cmsResponse]);

    const updateHeroSection = (updates: Partial<CareersPageState["heroSection"]>) => {
        setData((prev) => ({
            ...prev,
            heroSection: { ...prev.heroSection, ...updates },
        }));
    };

    const updateSecondSection = (updates: Partial<CareersPageState["secondSection"]>) => {
        setData((prev) => ({
            ...prev,
            secondSection: { ...prev.secondSection, ...updates },
        }));
    };

    const updateJob = (index: number, updates: Partial<JobItem>) => {
        setData((prev) => {
            const newJobs = [...prev.jobs];
            const defaultJob: JobItem = { enabled: true, jobTitle: "", companyName: "", jobType: "Full Time", location: "", aboutYou: [] };
            if (newJobs[index]) {
                newJobs[index] = { ...newJobs[index], ...updates };
            } else {
                newJobs[index] = { ...defaultJob, ...updates };
            }
            return {
                ...prev,
                jobs: newJobs,
            };
        });
    };

    const handlePublish = () => {
        const payload = {
            heroSection: {
                enabled: data.heroSection.enabled,
                primaryHeadline: data.heroSection.primaryHeadline,
                subHeadline: data.heroSection.subHeadline,
            },
            secondSection: {
                enabled: data.secondSection.enabled,
                primaryHeadline: data.secondSection.primaryHeadline,
                paragraph: data.secondSection.paragraph,
                images: data.secondSection.images,
            },
            jobs: data.jobs.map((job) => ({
                enabled: job.enabled,
                jobTitle: job.jobTitle,
                companyName: job.companyName,
                jobType: job.jobType,
                location: job.location,
                companyWebsite: job.companyWebsite,
                aboutJob: job.aboutJob,
                aboutYou: job.aboutYou,
            })),
        };

        updateCMSCareersPage(payload, {
            onSuccess: (responseData: any) => {
                console.log("Careers page updated successfully:", responseData);
            },
        });
    };

    return (
        <div>
            <PageHeader title="Careers Page" onPublish={handlePublish} />
            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto py-5 mt-6">
                <HeroSection data={data.heroSection} onChange={updateHeroSection} />
                <SecondSection data={data.secondSection} onChange={updateSecondSection} />
                <ThirdSection
                    data={data.jobs[0] || { enabled: true, jobTitle: "", companyName: "", jobType: "Full Time", location: "", aboutYou: [] }}
                    onChange={(updates) => updateJob(0, updates)}
                />
            </div>
        </div>
    );
}
