import AdmissionModeOption from "./(components)/AdmissionModeOption";
import TimelineField from "./(components)/TimelineField";

const timelineFields = [
    [
        { id: "applicationOpens", name: "applicationOpens", placeholder: "Application Opens (MM/DD/YYYY)" },
        { id: "applicationDeadline", name: "applicationDeadline", placeholder: "Application Deadline (MM/DD/YYYY)" },
    ],
    [
        { id: "entranceExam", name: "entranceExam", placeholder: "Entrance Exam (MHT-CET)(MM/DD/YYYY)" },
        { id: "meritListAnnouncement", name: "meritListAnnouncement", placeholder: "Merit List Announcement (MM/DD/YYYY)" },
    ],
    [
        { id: "counsellingRounds", name: "counsellingRounds", placeholder: "Counselling Rounds (Eg:May 25, 2025)" },
        { id: "academicSessionStarts", name: "academicSessionStarts", placeholder: "Academic Session Starts (MM/DD/YYYY)" },
    ],
];

const admissionModes = [
    { value: "merit", label: "Merit Based", description: "Admission based on academic performance" },
    { value: "entrance", label: "Entrance Based", description: "Admission through entrance exams" },
    { value: "management", label: "Management Quota", description: "Admission based Management" },
];

interface AdmissionProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}

export default function Admission({ formData, onUpdate }: AdmissionProps) {
    const handleTimelineChange = (field: string, value: string) => {
        // Map UI field names to API field names if necessary
        const fieldMap: any = {
            applicationOpens: "applicationOpeningDate",
            applicationDeadline: "applicationClosingDate",
            entranceExam: "entranceExamDate",
            meritListAnnouncement: "meritListAnnouncementDate",
            counsellingRounds: "counsellingStartsFrom",
            academicSessionStarts: "accademicSectionStartsFrom",
        };
        onUpdate(fieldMap[field] || field, value);
    };

    return (
        <div className="space-y-6 w-full">
            {/* Admission Timeline */}
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Admission Timeline</h3>
                {timelineFields.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex w-full gap-3">
                        {row.map((field) => (
                            <TimelineField
                                key={field.id}
                                id={field.id}
                                name={field.name}
                                placeholder={field.placeholder}
                                value={formData[field.id as keyof typeof formData] || ""}
                                onChange={(e: any) => handleTimelineChange(field.id, e.target.value)}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Admission Mode */}
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Admission Mode</h3>
                <div className="space-y-2">
                    {admissionModes.map((mode) => (
                        <AdmissionModeOption
                            key={mode.value}
                            value={mode.value}
                            label={mode.label}
                            description={mode.description}
                            name="admissionMode"
                            checked={formData.admissionMode === mode.label}
                            onChange={() => onUpdate("admissionMode", mode.label)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}