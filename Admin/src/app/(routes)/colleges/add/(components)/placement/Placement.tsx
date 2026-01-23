import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/components/ui/FormField";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import PlacementTrendRow from "./components/PlacementTrendRow";
import RecruiterRow from "./components/RecruiterRow";
import { useState } from "react";
import { ViewRecruitersDrawer } from "./modals/ViewRecruitersDrawer";
import { AddRecruiterModal } from "./modals/AddRecruiterModal";

const placementTrends = [
    { year: "YYYY", percentage: 66, package: "₹00.LPA" },
    { year: "YYYY", percentage: 66, package: "₹00.LPA" },
];

const packageStats = [
    { id: "avgPackage", name: "avgPackage", label: "Average Package (LPA)", placeholder: "e.g.45" },
    { id: "highestPackage", name: "highestPackage", label: "Highest Package (LPA)", placeholder: "e.g.45" },
    { id: "placementPercent", name: "placementPercent", label: "Placement %", placeholder: "e.g.45%" },
];

const recruiters = [
    { company: "App Station", roles: "Data Scientist, Strategist.....", logo: "appstation" },
    { company: "App Station", roles: "Data Scientist, Strategist.....", logo: "appstation" },
];

interface PlacementProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}

export default function Placement({ formData, onUpdate }: PlacementProps) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const handleStatChange = (fieldId: string, value: string) => {
        const fieldMap: any = {
            avgPackage: "averageSalary",
            highestPackage: "highestSalary",
            placementPercent: "placementPercentage",
        };
        onUpdate(fieldMap[fieldId] || fieldId, value);
    };
    return (
        <div className="space-y-8 w-full">
            {/* Year Placement Trends */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Year Placement Trends</h3>
                <div className="space-y-3">
                    {placementTrends.map((trend, index) => (
                        <PlacementTrendRow
                            key={index}
                            year={trend.year}
                            percentage={trend.percentage}
                            package={trend.package}
                        />
                    ))}
                </div>

            </div>

            {/* Package Statistics */}
            <div className="grid grid-cols-3 gap-4">
                {packageStats.map((stat) => (
                    <FormField
                        key={stat.id}
                        label={stat.label}
                        name={stat.id}
                        className="w-full"
                    >
                        <Input
                            id={stat.id}
                            name={stat.name}
                            type="number"
                            placeholder={stat.placeholder}
                            value={formData[stat.id === "avgPackage" ? "averageSalary" : stat.id === "highestPackage" ? "highestSalary" : "placementPercentage"]}
                            onChange={(e) => handleStatChange(stat.id, e.target.value)}
                        />
                    </FormField>
                ))}
            </div>

            {/* Added Recruiters */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Added Recruiters</h3>
                <div className="space-y-3">
                    {recruiters.map((recruiter, index) => (
                        <RecruiterRow
                            key={index}
                            company={recruiter.company}
                            roles={recruiter.roles}
                            logo={recruiter.logo}
                        />
                    ))}
                </div>
                {/* Add New Review Button */}
                <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full py-3.5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all border border-dashed border-black/10 rounded-xl mt-2 group cursor-pointer"
                >
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Add New Recruiter</span>
                </button>
            </div>

            {/* View All Recruiters */}
            <div className="pt-2">
                <button
                    type="button"
                    onClick={() => setIsDrawerOpen(true)}
                    className="flex items-center justify-center gap-2 w-full py-4 text-gray-500 hover:text-emerald-600 transition-all decoration-gray-300 group cursor-pointer"
                >
                    <span className="text-sm font-semibold">View All Recruiters</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <ViewRecruitersDrawer
                open={isDrawerOpen}
                onOpenChange={setIsDrawerOpen}
            />

            <AddRecruiterModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
}
