import { useState } from "react";
import AnnualFeeField from "./(components)/AnnualFeeField";
import { FeeBreakdownDrawer } from "./modals/FeeBreakdownDrawer";
import { SearchableSelect } from "@/src/components/ui/SearchableSelect";
import { Plus, Loader2 } from "lucide-react";
import ScholarshipCard from "./(components)/ScholarshipCard";
import { useScholarships } from "@/src/servicesHooks/scholarshipHooks/useScholarships";
import { Scholarship } from "@/src/servicesHooks/scholarshipHooks/types/scholarshipHooksType";

const annualFeeFields = [
    [
        { id: "hostelFees", name: "hostelFees", placeholder: "Hostel Fees" },
        { id: "messCharges", name: "messCharges", placeholder: "Mess Charges" },
    ],
    [
        { id: "libraryFees", name: "libraryFees", placeholder: "Library Fees" },
        { id: "laboratoryFees", name: "laboratoryFees", placeholder: "Laboratory Fees" },
    ],
    [
        { id: "sportsFees", name: "sportsFees", placeholder: "Sports Fees" },
    ],
];

interface FeeProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}



export default function Fee({ formData, onUpdate }: FeeProps) {
    const [selectedScholarshipId, setSelectedScholarshipId] = useState("");
    const [selectedScholarships, setSelectedScholarships] = useState<Scholarship[]>([]);

    // Fetch scholarships from API
    const { data: scholarshipsData, isLoading: isLoadingScholarships } = useScholarships();
    const availableScholarships = scholarshipsData?.data?.scholarships || [];

    const fieldMap: any = {
        hostelFees: "hostelFee",
        messCharges: "messFee",
        libraryFees: "libraryFee",
        laboratoryFees: "laboratoryFee",
        sportsFees: "sportsFee",
    };

    const handleFeeChange = (field: string, value: string) => {
        onUpdate(fieldMap[field] || field, value);
    };

    // Helper function to get the correct value from formData
    const getFeeValue = (fieldId: string) => {
        const mappedField = fieldMap[fieldId] || fieldId;
        return formData[mappedField] || "";
    };

    const [drawerState, setDrawerState] = useState<{
        open: boolean;
        title: string;
        data: { course: string; fee: string; duration: string }[];
    }>({
        open: false,
        title: "",
        data: [],
    });

    const availableScholarshipOptions = availableScholarships
        .filter(scholarship => !selectedScholarships.find(s => s._id === scholarship._id))
        .map(scholarship => ({
            label: `${scholarship.scholarshipName} - ₹${scholarship.totalFundingAmount.toLocaleString()} (${scholarship.scholarshipType})`,
            value: scholarship._id
        }));

    const handleAddScholarship = () => {
        if (selectedScholarshipId) {
            const scholarship = availableScholarships.find(s => s._id === selectedScholarshipId);
            if (scholarship) {
                const updated = [...selectedScholarships, scholarship];
                setSelectedScholarships(updated);
                setSelectedScholarshipId("");
                // Send only scholarship IDs to parent
                onUpdate('scholarships', updated.map(s => s._id));
            }
        }
    };

    const handleRemoveScholarship = (scholarshipId: string) => {
        const updated = selectedScholarships.filter(s => s._id !== scholarshipId);
        setSelectedScholarships(updated);
        // Send only scholarship IDs to parent
        onUpdate('scholarships', updated.map(s => s._id));
    };

    return (
        <div className="space-y-6 w-full">
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Available Scholarships</h3>
                
                {isLoadingScholarships ? (
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                        <span className="ml-2 text-sm text-gray-600">Loading scholarships...</span>
                    </div>
                ) : (
                    <>
                        <div className="flex gap-2">
                            <div className="flex-1">
                                <SearchableSelect
                                    options={availableScholarshipOptions}
                                    value={selectedScholarshipId}
                                    onValueChange={setSelectedScholarshipId}
                                    placeholder="Search and select scholarship..."
                                    searchPlaceholder="Search scholarships..."
                                    className="w-full"
                                />
                            </div>
                            <button
                                onClick={handleAddScholarship}
                                disabled={!selectedScholarshipId}
                                className="px-4 h-10 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                Add
                            </button>
                        </div>

                        {selectedScholarships.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="text-xs font-medium text-gray-600 uppercase tracking-wide">Selected Scholarships</h4>
                                <div className="space-y-2">
                                    {selectedScholarships.map((scholarship) => (
                                        <ScholarshipCard
                                            key={scholarship._id}
                                            scholarship={scholarship}
                                            handleRemoveScholarship={handleRemoveScholarship}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Annual Fee Breakdown</h3>
                {annualFeeFields.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex w-full gap-3">
                        {row.map((field) => (
                            <AnnualFeeField
                                key={field.id}
                                id={field.id}
                                name={field.name}
                                placeholder={field.placeholder}
                                value={getFeeValue(field.id)}
                                onChange={(e: any) => handleFeeChange(field.id, e.target.value)}
                            />
                        ))}
                        {row.length === 1 && <div className="w-1/2" />}
                    </div>
                ))}
            </div>

            <FeeBreakdownDrawer
                open={drawerState.open}
                onOpenChange={(open) => setDrawerState({ ...drawerState, open })}
                title={drawerState.title}
                initialData={drawerState.data}
            />
        </div>
    );
}