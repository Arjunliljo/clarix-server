import { Filter } from "@/src/components/ui/Filter";
import { Input } from "@/src/components/ui/input";
import { SectionContainer } from "@/src/components/ui/SectionContainer";
import { Search } from "lucide-react";
import { filterOptions } from "../../exams/data/data";
import ReviewCard from "./ReviewCard";

export default function ReviewList() {
    return (
        <SectionContainer>
            <div className="flex items-start justify-between gap-6 mb-6 flex-wrap">
                <div className="flex items-center gap-3 flex-1">
                    <input
                        type="checkbox"
                        className="appearance-none w-[14px] h-[14px] border-[0.5px] border-[#a6c3b9] rounded-[3px] cursor-pointer checked:bg-[#2d9a75] checked:border-[#2d9a75] relative flex items-center justify-center shrink-0 mt-2"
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
                </div>
            </div>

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