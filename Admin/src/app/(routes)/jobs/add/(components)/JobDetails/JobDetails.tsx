import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import { Textarea } from "@/src/components/ui/textarea";
import { Globe } from "lucide-react";

export default function JobDetails() {
    return (
        <div className="space-y-6">
            {/* Job Title and Company */}
            <div className="flex w-full gap-4">
                <div className="w-1/2">
                    <FormField label="Job Title" name="jobTitle">
                        <Input placeholder="e.g. Software Developer Intern" />
                    </FormField>
                </div>
                <div className="w-1/2">
                    <FormField label="Company / Recruiter Name" name="company">
                        <Select
                            value=""
                            onValueChange={() => { }}
                            placeholder="Select Type"
                            options={[
                                { label: "Google", value: "google" },
                                { label: "Microsoft", value: "microsoft" },
                            ]}
                        />
                    </FormField>
                </div>
            </div>

            {/* Job Type and Location */}
            <div className="flex w-full gap-4">
                <div className="w-1/2">
                    <FormField label="Job Type" name="jobType">
                        <Select
                            value=""
                            onValueChange={() => { }}
                            placeholder="Select Type"
                            options={[
                                { label: "Full Time", value: "full_time" },
                                { label: "Part Time", value: "part_time" },
                                { label: "Internship", value: "internship" },
                            ]}
                        />
                    </FormField>
                </div>
                <div className="w-1/2">
                    <FormField label="Location" name="location">
                        <Input placeholder="City / Remote / Hybrid" />
                    </FormField>
                </div>
            </div>

            {/* Salary Range (labeled Description in design, corrected to Salary Range) */}
            <FormField label="Salary Range" name="salary">
                <div className="flex items-center gap-3">
                    <div className="flex-1">
                        <Input placeholder="Minimum" type="number" />
                    </div>
                    <span className="text-sm text-gray-500 font-medium">to</span>
                    <div className="flex-1">
                        <Input placeholder="Maximum" type="number" />
                    </div>
                    <div className="w-32">
                        <Select
                            value=""
                            onValueChange={() => { }}
                            placeholder="₹ LPA"
                            options={[
                                { label: "₹ LPA", value: "lpa" },
                                { label: "$ USD", value: "usd" },
                            ]}
                        />
                    </div>
                </div>
            </FormField>

            {/* Company Website */}
            <FormField label="Company Website" name="website">
                <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input placeholder="https://clarixedu.com" className="pl-9" />
                </div>
            </FormField>

            {/* Employee Size and Industry */}
            <div className="flex w-full gap-4">
                <div className="w-1/2">
                    <FormField label="Employee Size" name="employeeSize">
                        <Input placeholder="e.g. Analytics, Big Data" />
                    </FormField>
                </div>
                <div className="w-1/2">
                    <FormField label="Industry" name="industry">
                        <Input placeholder="e.g. Analytics, Big Data" />
                    </FormField>
                </div>
            </div>

            {/* Short About Job */}
            <FormField label="Short About Job" name="shortDescription">
                <Textarea placeholder="Write a short Description" rows={4} />
            </FormField>
        </div>
    )
}