import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Plus } from "lucide-react";


export default function Overview() {
    return (
        <div className="space-y-6 w-full overflow-y-auto">
            <FormField label="College Overview" name="collegeOverview">
                <textarea
                    id="collegeOverview"
                    name="collegeOverview"
                    placeholder="Eg: At MIT Mumbai"
                    rows={4}
                    className="w-full rounded-lg border border-black/10 bg-white/70 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 resize-none"
                />
            </FormField>

            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Key Highlights</h3>
                <div className="flex w-full gap-3">
                    <div className="w-1/3">
                        <Input
                            id="founded"
                            name="founded"
                            type="text"
                            placeholder="Founded"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="affiliatedUniversity"
                            name="affiliatedUniversity"
                            type="text"
                            placeholder="Affiliated University"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="students"
                            name="students"
                            type="text"
                            placeholder="Students"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>
                <div className="flex w-full gap-3">
                    <div className="w-1/3">
                        <Input
                            id="accreditation"
                            name="accreditation"
                            type="text"
                            placeholder="Accreditation"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="type"
                            name="type"
                            type="text"
                            placeholder="Type"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="campusSize"
                            name="campusSize"
                            type="text"
                            placeholder="Campus Size"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Placement Statistics</h3>
                <div className="flex w-full gap-3">
                    <div className="w-1/2">
                        <Input
                            id="averagePlacement"
                            name="averagePlacement"
                            type="text"
                            placeholder="Average Placement"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/2">
                        <Input
                            id="placementRate"
                            name="placementRate"
                            type="text"
                            placeholder="Placement Rate"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>
                <div className="flex w-full gap-3">
                    <div className="w-1/2">
                        <Input
                            id="highestPackage"
                            name="highestPackage"
                            type="text"
                            placeholder="Highest Package"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                    <div className="w-1/2">
                        <Input
                            id="topRecruiters"
                            name="topRecruiters"
                            type="text"
                            placeholder="Top Recruiters"
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>
                </div>
            </div>

            {/* Popular Courses */}
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Popular Courses</h3>
                <button
                    type="button"
                    className="flex items-center gap-2 h-10 px-4 rounded-lg border border-black/10 bg-white/70 text-gray-500 hover:bg-gray-50 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm">Add Courses</span>
                </button>
            </div>
        </div>
    );
}