import { useState } from "react";
import AnnualFeeField from "./(components)/AnnualFeeField";
import { FeeBreakdownDrawer } from "./modals/FeeBreakdownDrawer";
import { SearchableSelect } from "@/src/components/ui/SearchableSelect";
import { Plus } from "lucide-react";
import ScholarshipCard from "./(components)/ScholarshipCard";


const AVAILABLE_SCHOLARSHIPS = [
    { id: "1", name: "National Merit Scholarship", type: "Merit-Based", amount: "₹50,000/year", criteria: "Top 5% students" },
    { id: "2", name: "SC/ST Scholarship", type: "Category-Based", amount: "₹40,000/year", criteria: "SC/ST category students" },
    { id: "3", name: "OBC Scholarship", type: "Category-Based", amount: "₹30,000/year", criteria: "OBC category students" },
    { id: "4", name: "EWS Scholarship", type: "Income-Based", amount: "₹35,000/year", criteria: "Family income < ₹1 lakh" },
    { id: "5", name: "Sports Excellence Scholarship", type: "Sports-Based", amount: "₹60,000/year", criteria: "State/National level players" },
    { id: "6", name: "Girl Child Scholarship", type: "Gender-Based", amount: "₹25,000/year", criteria: "Female students" },
    { id: "7", name: "Minority Scholarship", type: "Community-Based", amount: "₹30,000/year", criteria: "Minority community students" },
    { id: "8", name: "Disability Scholarship", type: "Differently-Abled", amount: "₹45,000/year", criteria: "Students with disabilities" },
    { id: "9", name: "Single Parent Scholarship", type: "Family-Based", amount: "₹35,000/year", criteria: "Single parent family" },
    { id: "10", name: "Alumni Scholarship", type: "Legacy", amount: "₹40,000/year", criteria: "Children of alumni" },
];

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
    const [selectedScholarships, setSelectedScholarships] = useState<typeof AVAILABLE_SCHOLARSHIPS>([]);

    const handleFeeChange = (field: string, value: string) => {
        const fieldMap: any = {
            hostelFees: "hostelFee",
            messCharges: "messFee",
            libraryFees: "libraryFee",
            laboratoryFees: "laboratoryFee",
            sportsFees: "sportsFee",
        };
        onUpdate(fieldMap[field] || field, value);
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

    const availableScholarshipOptions = AVAILABLE_SCHOLARSHIPS
        .filter(scholarship => !selectedScholarships.find(s => s.id === scholarship.id))
        .map(scholarship => ({
            label: `${scholarship.name} - ${scholarship.amount} (${scholarship.type})`,
            value: scholarship.id
        }));

    const handleAddScholarship = () => {
        if (selectedScholarshipId) {
            const scholarship = AVAILABLE_SCHOLARSHIPS.find(s => s.id === selectedScholarshipId);
            if (scholarship) {
                const updated = [...selectedScholarships, scholarship];
                setSelectedScholarships(updated);
                setSelectedScholarshipId("");
                onUpdate('scholarships', updated);
            }
        }
    };

    const handleRemoveScholarship = (scholarshipId: string) => {
        const updated = selectedScholarships.filter(s => s.id !== scholarshipId);
        setSelectedScholarships(updated);
        onUpdate('scholarships', updated);
    };

    return (
        <div className="space-y-6 w-full">
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Available Scholarships</h3>
                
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
                                    key={scholarship.id}
                                    scholarship={scholarship}
                                    handleRemoveScholarship={handleRemoveScholarship}
                                />
                            ))}
                        </div>
                    </div>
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
                                value={formData[field.id as keyof typeof formData] || ""}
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