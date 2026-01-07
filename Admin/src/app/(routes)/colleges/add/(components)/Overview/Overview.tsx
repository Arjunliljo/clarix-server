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
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="affiliatedUniversity"
                            name="affiliatedUniversity"
                            type="text"
                            placeholder="Affiliated University"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="students"
                            name="students"
                            type="text"
                            placeholder="Students"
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
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="type"
                            name="type"
                            type="text"
                            placeholder="Type"
                        />
                    </div>
                    <div className="w-1/3">
                        <Input
                            id="campusSize"
                            name="campusSize"
                            type="text"
                            placeholder="Campus Size"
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
                        />
                    </div>
                    <div className="w-1/2">
                        <Input
                            id="placementRate"
                            name="placementRate"
                            type="text"
                            placeholder="Placement Rate"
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
                        />
                    </div>
                    <div className="w-1/2">
                        <Input
                            id="topRecruiters"
                            name="topRecruiters"
                            type="text"
                            placeholder="Top Recruiters"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}