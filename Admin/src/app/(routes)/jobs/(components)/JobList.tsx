
import { useState } from "react";
import { SectionContainer } from "@/src/components/ui/SectionContainer";

import { dummyJobData } from "@/src/lib/dummyData";
import JobListItem from "./JobListItem";
import { Search } from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Filter } from "@/src/components/ui/Filter";
import { filterOptions } from "../../exams/data/data";

export default function JobList() {
    const [selectedJobs, setSelectedJobs] = useState<boolean>(false);
    return (
        <SectionContainer>

            <div className="flex items-start justify-between gap-6 mb-6 flex-wrap">
                <div className="flex items-center gap-3 flex-1">
                    <input
                        type="checkbox"
                        className="w-3.5 h-3.5 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
                    />
                    <div className="relative w-full max-w-[500px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="search"
                            className="pl-11 h-11 bg-[#F9FAFB] border-black/5 rounded-xl focus:bg-white transition-all shadow-none"
                            value=""
                            onChange={(e) => { }}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap justify-end">
                    <Filter
                        options={filterOptions}
                    />
                    <Filter
                        options={filterOptions}
                    />
                    <Filter
                        options={filterOptions}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {dummyJobData.map((job: any, index: number) => (
                    <JobListItem selectedJobs={selectedJobs} setSelectedJobs={setSelectedJobs} data={job} showDivider={index < dummyJobData.length - 1} />
                ))}
            </div>
        </SectionContainer>
    )
}