
import { useState } from "react";
import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { SectionContainer } from "@/src/components/ui/SectionContainer";

import { dummyJobData } from "@/src/lib/dummyData";
import JobListItem from "./JobListItem";
import { Filter } from "@/src/components/ui/Filter";
import { filterOptions } from "../../exams/data/data";

export default function JobList() {
    const [selectedJobs, setSelectedJobs] = useState<boolean>(false);
    return (
        <SectionContainer>

            <SectionSearchAndFilterHeader
                searchValue=""
                onSearchChange={(e) => { }}
            >
                <Filter
                    options={filterOptions}
                />
                <Filter
                    options={filterOptions}
                />
                <Filter
                    options={filterOptions}
                />
            </SectionSearchAndFilterHeader>

            <div className="flex flex-col gap-4">
                {dummyJobData.map((job: any, index: number) => (
                    <JobListItem selectedJobs={selectedJobs} setSelectedJobs={setSelectedJobs} data={job} showDivider={index < dummyJobData.length - 1} />
                ))}
            </div>
        </SectionContainer>
    )
}