import { useState } from "react";
import AnnualFeeField from "./(components)/AnnualFeeField";
import FeeTable from "./(components)/FeeTable";
import { FeeBreakdownDrawer } from "./modals/FeeBreakdownDrawer";

const tuitionFeeData = [
    { course: "B.Tech (CSE)", fee: "₹120,000", duration: "4 years" },
];

const scholarshipData = [
    { course: "Merit Scholarship", fee: "Top 10% students", duration: "Up to 50%" },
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
    const handleFeeChange = (field: string, value: string) => {
        // Map UI field names to API if needed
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

    const openDrawer = (title: string, data: { course: string; fee: string; duration: string }[]) => {
        setDrawerState({ open: true, title, data });
    };

    return (
        <div className="space-y-6 w-full">
            {/* Tuition Fee Breakdown */}
            {/* <FeeTable
                title="Tuition Fee Breakdown"
                headers={["Course", "Annual Tuition Fee", "Duration"]}
                rows={tuitionFeeData}
                onAddClick={() => openDrawer("Tuition Fee Breakdown", tuitionFeeData)}
            /> */}

            {/* Scholarships & Financial Aid */}
            {/* <FeeTable
                title="Scholarships & Financial Aid"
                headers={["Course", "Annual Tuition Fee", "Duration"]}
                rows={scholarshipData}
                onAddClick={() => openDrawer("Scholarships & Financial Aid", scholarshipData)}
            /> */}

            {/* Annual Fee Breakdown */}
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
                        {/* Add empty placeholder if only one field in row */}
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