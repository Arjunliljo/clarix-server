import SectionSearchAndFilterHeader from "@/src/components/common/SectionSearchAndFilterHeader";
import { Filter } from "@/src/components/ui/Filter";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import { filterOptions } from "../../exams/data/data";
import ReviewCard from "./ReviewCard";

export default function ReviewList() {
    return (
        <SectionContainer>
            <SectionSearchAndFilterHeader
                searchValue=""
                onSearchChange={(e) => { }}
            >
                <Filter
                    options={filterOptions}
                />
            </SectionSearchAndFilterHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ReviewCard />
                <ReviewCard />
                <ReviewCard />
                <ReviewCard />
                <ReviewCard />
                <ReviewCard />
            </div>
        </SectionContainer>
    )
}