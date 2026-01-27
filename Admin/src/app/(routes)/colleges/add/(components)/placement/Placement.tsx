import { Input } from "@/src/components/ui/input";
import { FormField } from "@/src/components/ui/FormField";
import {  ChevronRight, Plus, X } from "lucide-react";
import { useState } from "react";
import { ViewRecruitersDrawer } from "./modals/ViewRecruitersDrawer";
import { AddRecruiterModal } from "./modals/AddRecruiterModal";
import { SearchableSelect } from "@/src/components/ui/SearchableSelect";

interface PlacementTrend {
    year: string;
    avgSalary: string;
    placementPercentage: string;
}

const packageStats = [
    { id: "avgPackage", name: "avgPackage", label: "Average Package (LPA)", placeholder: "e.g.45" },
    { id: "highestPackage", name: "highestPackage", label: "Highest Package (LPA)", placeholder: "e.g.45" },
    { id: "placementPercent", name: "placementPercent", label: "Placement %", placeholder: "e.g.45%" },
];

// Dummy recruiter database
const AVAILABLE_RECRUITERS = [
    { id: "1", company: "Google", roles: "Software Engineer, Product Manager, Data Analyst", logo: "GOOGLE", sector: "Technology" },
    { id: "2", company: "Microsoft", roles: "Cloud Solutions Architect, Software Developer, AI Engineer", logo: "MSFT", sector: "Technology" },
    { id: "3", company: "Amazon", roles: "Business Analyst, Operations Manager, Software Developer", logo: "AMZN", sector: "E-Commerce" },
    { id: "4", company: "Infosys", roles: "Systems Engineer, Consultant, Project Manager", logo: "INFY", sector: "IT Services" },
    { id: "5", company: "TCS", roles: "Software Developer, Business Analyst, QA Engineer", logo: "TCS", sector: "IT Services" },
    { id: "6", company: "Wipro", roles: "Software Engineer, Data Scientist, Cloud Engineer", logo: "WIPRO", sector: "IT Services" },
    { id: "7", company: "Accenture", roles: "Technology Consultant, Strategy Analyst, Developer", logo: "ACN", sector: "Consulting" },
    { id: "8", company: "Deloitte", roles: "Business Consultant, Financial Analyst, Risk Manager", logo: "DLTE", sector: "Consulting" },
    { id: "9", company: "Goldman Sachs", roles: "Financial Analyst, Investment Banker, Risk Analyst", logo: "GS", sector: "Finance" },
    { id: "10", company: "HDFC Bank", roles: "Management Trainee, Relationship Manager, Credit Analyst", logo: "HDFC", sector: "Banking" },
    { id: "11", company: "Flipkart", roles: "Product Manager, Software Engineer, Data Analyst", logo: "FLPKT", sector: "E-Commerce" },
    { id: "12", company: "Paytm", roles: "Backend Developer, Product Analyst, Marketing Manager", logo: "PAYTM", sector: "Fintech" },
];

interface PlacementProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}

export default function Placement({ formData, onUpdate }: PlacementProps) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedRecruiterId, setSelectedRecruiterId] = useState("");
    const [selectedRecruiters, setSelectedRecruiters] = useState<typeof AVAILABLE_RECRUITERS>([]);
    
    // Placement trends state
    const [placementTrends, setPlacementTrends] = useState<PlacementTrend[]>([]);
    const [currentTrend, setCurrentTrend] = useState<PlacementTrend>({
        year: "",
        avgSalary: "",
        placementPercentage: "",
    });

    const handleStatChange = (fieldId: string, value: string) => {
        const fieldMap: any = {
            avgPackage: "averageSalary",
            highestPackage: "highestSalary",
            placementPercent: "placementPercentage",
        };
        onUpdate(fieldMap[fieldId] || fieldId, value);
    };

    const handleAddPlacementTrend = () => {
        if (currentTrend.year && currentTrend.avgSalary && currentTrend.placementPercentage) {
            const updated = [...placementTrends, currentTrend];
            setPlacementTrends(updated);
            setCurrentTrend({ year: "", avgSalary: "", placementPercentage: "" });
            onUpdate('placementTrends', updated);
        }
    };

    const handleRemovePlacementTrend = (index: number) => {
        const updated = placementTrends.filter((_, i) => i !== index);
        setPlacementTrends(updated);
        onUpdate('placementTrends', updated);
    };

    // Available recruiters (excluding already selected ones)
    const availableRecruiterOptions = AVAILABLE_RECRUITERS
        .filter(recruiter => !selectedRecruiters.find(r => r.id === recruiter.id))
        .map(recruiter => ({
            label: `${recruiter.company} - ${recruiter.sector}`,
            value: recruiter.id
        }));

    const handleAddRecruiter = () => {
        if (selectedRecruiterId) {
            const recruiter = AVAILABLE_RECRUITERS.find(r => r.id === selectedRecruiterId);
            if (recruiter) {
                const updated = [...selectedRecruiters, recruiter];
                setSelectedRecruiters(updated);
                setSelectedRecruiterId("");
                onUpdate('recruiters', updated);
            }
        }
    };

    const handleRemoveRecruiter = (recruiterId: string) => {
        const updated = selectedRecruiters.filter(r => r.id !== recruiterId);
        setSelectedRecruiters(updated);
        onUpdate('recruiters', updated);
    };
    return (
        <div className="space-y-8 w-full">
            {/* Year Placement Trends - Historical Data */}
            <div className="space-y-4 p-5 bg-blue-50/50 border border-blue-200 rounded-xl">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Year Placement Trends</h3>
                    <span className="text-xs text-gray-500 font-medium">(Historical yearly data)</span>
                </div>
                
                {/* Input Fields */}
                <div className="space-y-3">
                    <div className="flex gap-3 items-end">
                        <FormField label="Year" name="year" className="flex-1">
                            <Input
                                type="text"
                                placeholder="e.g., 2024"
                                value={currentTrend.year}
                                onChange={(e) => setCurrentTrend({ ...currentTrend, year: e.target.value })}
                            />
                        </FormField>
                        <FormField label="Average Salary (LPA)" name="avgSalary" className="flex-1">
                            <Input
                                type="number"
                                placeholder="e.g., 8.5"
                                value={currentTrend.avgSalary}
                                onChange={(e) => setCurrentTrend({ ...currentTrend, avgSalary: e.target.value })}
                            />
                        </FormField>
                        <FormField label="Placement %" name="placementPercentage" className="flex-1">
                            <Input
                                type="number"
                                placeholder="e.g., 85"
                                value={currentTrend.placementPercentage}
                                onChange={(e) => setCurrentTrend({ ...currentTrend, placementPercentage: e.target.value })}
                            />
                        </FormField>
                        <button
                            type="button"
                            onClick={handleAddPlacementTrend}
                            disabled={!currentTrend.year || !currentTrend.avgSalary || !currentTrend.placementPercentage}
                            className="px-4 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add
                        </button>
                    </div>
                </div>

                {/* Display Added Trends */}
                {placementTrends.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-medium text-gray-600 uppercase tracking-wide">Added Yearly Trends</h4>
                        <div className="space-y-2">
                            {placementTrends.map((trend, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-white border border-blue-200 rounded-lg"
                                >
                                    <div className="flex items-center gap-6">
                                        <div>
                                            <span className="text-xs text-gray-500 font-medium">Year</span>
                                            <p className="text-sm font-semibold text-gray-900">{trend.year}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 font-medium">Avg Salary</span>
                                            <p className="text-sm font-semibold text-emerald-700">₹{trend.avgSalary} LPA</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 font-medium">Placement %</span>
                                            <p className="text-sm font-semibold text-gray-900">{trend.placementPercentage}%</p>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleRemovePlacementTrend(index)}
                                        className="p-1 hover:bg-red-100 rounded-full transition-colors"
                                    >
                                        <X className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Overall Package Statistics */}
            <div className="space-y-4 p-5 bg-amber-50/50 border border-amber-200 rounded-xl">
                <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Overall Package Statistics</h3>
                    <span className="text-xs text-gray-500 font-medium">(Current overall stats)</span>
                </div>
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
            </div>

            {/* Select Recruiters */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">Select Recruiters</h3>
                
                {/* Search and Add Recruiter */}
                <div className="flex gap-2">
                    <div className="flex-1">
                        <SearchableSelect
                            options={availableRecruiterOptions}
                            value={selectedRecruiterId}
                            onValueChange={setSelectedRecruiterId}
                            placeholder="Search and select recruiter..."
                            searchPlaceholder="Search recruiters..."
                            className="w-full"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleAddRecruiter}
                        disabled={!selectedRecruiterId}
                        className="px-4 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Add
                    </button>
                </div>

                {/* Selected Recruiters */}
                {selectedRecruiters.length > 0 && (
                    <div className="space-y-3">
                        {selectedRecruiters.map((recruiter) => (
                            <div
                                key={recruiter.id}
                                className="group flex items-center justify-between p-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:border-emerald-300 transition-all"
                            >
                                <div className="flex items-center gap-3 flex-1">
                                    <div className="bg-white px-3 py-1.5 rounded-lg border border-emerald-200">
                                        <span className="text-[10px] font-bold tracking-tighter text-gray-800 uppercase italic">
                                            {recruiter.logo}
                                            <span className="text-emerald-500 ml-0.5">^</span>
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-semibold text-gray-800">{recruiter.company}</span>
                                            <span className="px-2 py-0.5 text-xs font-medium bg-white text-emerald-700 rounded-full">
                                                {recruiter.sector}
                                            </span>
                                        </div>
                                        <span className="text-xs text-gray-600 font-medium">{recruiter.roles}</span>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveRecruiter(recruiter.id)}
                                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-100 rounded-md transition-all"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Add New Recruiter Button */}
                <button
                    type="button"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full py-3.5 text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all border border-dashed border-black/10 rounded-xl mt-2 group cursor-pointer"
                >
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">Create New Recruiter</span>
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
