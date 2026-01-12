import { MapPin, MoreVertical, Building2, IndianRupee, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/src/components/common/StatusBadge";
import { ActionMenu } from "@/src/components/common/ActionMenu";

interface JobListItemProps {
    selectedJobs: boolean;
    setSelectedJobs: (selectedJobs: boolean) => void;
    data: any
    showDivider: boolean
}

export default function JobListItem({ selectedJobs, setSelectedJobs, data, showDivider }: JobListItemProps) {
    return (
        <>
            <div className="flex items-start justify-between w-full py-2">
                <div className="flex gap-3 items-center flex-1">
                    <input
                        type="checkbox"
                        checked={selectedJobs}
                        onChange={() => setSelectedJobs(!selectedJobs)}
                        className="w-3.5 h-3.5 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
                    />
                    <div className="flex gap-3 items-center">
                        <div className="h-12 w-12 rounded-xl overflow-hidden bg-gray-200 flex-shrink-0">
                            <img
                                src={"/assets/DummyCollege.png"}
                                alt={"Job"}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex flex-col gap-0.5">
                            <div className="flex gap-2 items-center">
                                <h3 className="font-medium text-base leading-5 text-[#364440] whitespace-nowrap">
                                    {data?.role}
                                </h3>
                                <StatusBadge status={data?.status || "Draft"} className="min-w-0" />
                            </div>
                            <div className="flex gap-2 items-center">
                                <div className="flex gap-0.5 items-center h-4">
                                    <Building2 className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                                    <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                                        {data?.company}
                                    </span>
                                </div>
                                <div className="flex gap-0.5 items-center h-4">
                                    <MapPin className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                                    <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                                        {data?.location}
                                    </span>
                                </div>
                                <div className="flex gap-0.5 items-center h-4">
                                    <IndianRupee className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                                    <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                                        {data?.salary}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Stats and Options */}
                <div className="flex gap-6 items-start px-0">
                    <div className="flex gap-5 items-start">
                        {/* Applicants */}
                        <div className="flex flex-col gap-1.5 items-center w-[53px]">
                            <p className="font-semibold text-sm leading-5 text-[#364440] text-center tracking-[-0.32px] w-full">
                                {data?.applicants}
                            </p>
                            <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px] w-full text-center">
                                Applications
                            </p>
                        </div>

                        {/* Experience */}
                        <div className="flex flex-col gap-1.5 items-center whitespace-nowrap">
                            <p className="font-semibold text-sm leading-5 text-[#364440] text-center tracking-[-0.32px]">
                                {data?.experience}
                            </p>
                            <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px]">
                                Experience
                            </p>
                        </div>

                        {/* Type */}
                        <div className="flex flex-col gap-1.5 items-center whitespace-nowrap">
                            <p className="font-semibold text-sm leading-5 text-[#364440] text-center tracking-[-0.32px]">
                                {data?.type}
                            </p>
                            <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px]">
                                Job Type
                            </p>
                        </div>

                        {/* Posted Date */}
                        <div className="flex flex-col gap-1.5 items-center whitespace-nowrap">
                            <p className="font-semibold text-sm leading-5 text-[#364440] text-center tracking-[-0.32px]">
                                {data?.postedDate}
                            </p>
                            <p className="font-normal text-xs leading-4 text-[#868f8b] tracking-[-0.28px]">
                                Posted
                            </p>
                        </div>
                    </div>

                    {/* Options Menu */}
                    <ActionMenu
                        trigger={
                            <button className="w-5 h-5 flex items-center justify-center cursor-pointer rounded">
                                <MoreVertical className="w-5 h-5 text-[#364440]" />
                            </button>
                        }
                        items={[
                            { label: "Edit", icon: Pencil, onClick: () => { } },
                            { label: "Delete", icon: Trash2, danger: true, onClick: () => { } },
                        ]}
                    />
                </div>

            </div>
            {showDivider && <div className="h-px bg-gray-100 w-full " />}
        </>
    )
}