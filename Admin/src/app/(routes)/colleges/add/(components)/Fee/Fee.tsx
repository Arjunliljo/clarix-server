import AnnualFeeField from "./(components)/AnnualFeeField";
import FeeTable from "./(components)/FeeTable";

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

export default function Fee() {
    return (
        <div className="space-y-6 w-full">
            {/* Tuition Fee Breakdown */}
            <FeeTable
                title="Tuition Fee Breakdown"
                headers={["Course", "Annual Tuition Fee", "Duration"]}
                rows={tuitionFeeData}
            />

            {/* Scholarships & Financial Aid */}
            <FeeTable
                title="Scholarships & Financial Aid"
                headers={["Course", "Annual Tuition Fee", "Duration"]}
                rows={scholarshipData}
            />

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
                            />
                        ))}
                        {/* Add empty placeholder if only one field in row */}
                        {row.length === 1 && <div className="w-1/2" />}
                    </div>
                ))}
            </div>
        </div>
    );
}