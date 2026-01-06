import { Input } from "@/src/components/ui/input";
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

export default function Admission() {
    return (
        <div className="space-y-6 w-full">
            {/* Admissions Open */}
            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Admissions Open</h3>
                <div className="flex gap-3">
                    <div className="w-24">
                        <Input
                            id="days"
                            name="days"
                            type="number"
                            placeholder="Days"
                            min={0}
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-center"
                        />
                    </div>
                    <div className="w-24">
                        <Input
                            id="hours"
                            name="hours"
                            type="number"
                            placeholder="Hours"
                            min={0}
                            max={23}
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-center"
                        />
                    </div>
                    <div className="w-24">
                        <Input
                            id="mins"
                            name="mins"
                            type="number"
                            placeholder="Mins"
                            min={0}
                            max={59}
                            className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0 text-center"
                        />
                    </div>
                </div>
            </div>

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
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}