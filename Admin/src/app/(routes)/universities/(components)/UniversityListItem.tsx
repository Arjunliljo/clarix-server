import { Building2, MoreVertical, Eye, Pencil, Ban, FileText, Share2, Trash2, MapPin, Calendar, Building } from "lucide-react";
import { ActionMenu } from "@/src/components/common/ActionMenu";

interface UniversityListItemProps {
    university: any;
    isSelected: boolean;
    onToggleSelection: (id: string) => void;
    showDivider: boolean;
}

export function UniversityListItem({
    university,
    isSelected,
    onToggleSelection,
    showDivider,
}: UniversityListItemProps) {
    return (
        <div>
            <div className="flex items-center justify-between w-full py-2">
                <div className="flex gap-3 items-center flex-1">
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelection(university._id)}
                        className="w-3.5 h-3.5 border-[0.5px] border-[#a6c3b9] border-solid rounded-[3px] cursor-pointer"
                    />
                    <div className="flex gap-3 items-center">
                        <div className="h-12 w-12 rounded-xl overflow-hidden bg-blue-50 flex-shrink-0 flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-blue-600" />
                        </div>

                        {/* University Info */}
                        <div className="flex flex-col gap-0.5">
                            <div className="flex gap-2 items-center">
                                <h3 className="font-medium text-base leading-5 text-[#364440] whitespace-nowrap">
                                    {university.name}
                                </h3>
                            </div>
                            <div className="flex gap-2 items-center">
                                <div className="flex gap-0.5 items-center h-4">
                                    <MapPin className="w-4 h-4 text-[rgba(54,68,62,0.6)]" />
                                    <span className="text-xs font-normal leading-4 text-[rgba(54,68,62,0.6)] tracking-[-0.28px] whitespace-nowrap">
                                        {university.location}
                                    </span>
                                </div>
                                <div className="w-1 h-1 rounded-full bg-[#868f8b]" />
                                <span className="text-xs font-normal leading-4 text-[#868f8b] whitespace-nowrap">
                                    {university.type}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Stats and Options */}
                <div className="flex gap-6 items-center px-0">
                    {/* University Stats */}
                    <div className="flex gap-6 items-center">
                        {/* Established */}
                        <div className="flex flex-col gap-0.5 items-center min-w-[80px]">
                            <div className="flex gap-1 items-center">
                                <Calendar className="w-3.5 h-3.5 text-[#868f8b]" />
                                <span className="text-xs font-medium leading-4 text-[#868f8b]">
                                    Est.
                                </span>
                            </div>
                            <span className="text-sm font-semibold leading-5 text-[#364440]">
                                {university.established}
                            </span>
                        </div>

                        {/* Affiliated Colleges */}
                        <div className="flex flex-col gap-0.5 items-center min-w-[80px]">
                            <div className="flex gap-1 items-center">
                                <Building className="w-3.5 h-3.5 text-[#868f8b]" />
                                <span className="text-xs font-medium leading-4 text-[#868f8b]">
                                    Colleges
                                </span>
                            </div>
                            <span className="text-sm font-semibold leading-5 text-[#364440]">
                                {university.affiliatedColleges}
                            </span>
                        </div>

                        {/* Students */}
                        <div className="flex flex-col gap-0.5 items-center min-w-[80px]">
                            <span className="text-xs font-medium leading-4 text-[#868f8b]">
                                Students
                            </span>
                            <span className="text-sm font-semibold leading-5 text-[#364440]">
                                {university.students >= 1000
                                    ? `${(university.students / 1000).toFixed(0)}K`
                                    : university.students}
                            </span>
                        </div>

                        {/* Rating */}
                        <div className="flex flex-col gap-0.5 items-center min-w-[60px]">
                            <span className="text-xs font-medium leading-4 text-[#868f8b]">
                                Rating
                            </span>
                            <div className="flex gap-1 items-center">
                                <span className="text-sm font-semibold leading-5 text-[#364440]">
                                    {university.rating}
                                </span>
                                <span className="text-xs text-[#868f8b]">★</span>
                            </div>
                        </div>
                    </div>

                    <ActionMenu
                        trigger={
                            <button className="w-5 h-5 flex items-center justify-center cursor-pointer rounded">
                                <MoreVertical className="w-5 h-5 text-[#364440]" />
                            </button>
                        }
                        items={[
                            { label: "View", icon: Eye, onClick: () => { } },
                            { label: "Edit", icon: Pencil, onClick: () => { } },
                            { label: "Suspend", icon: Ban, onClick: () => { } },
                            { label: "Draft", icon: FileText, onClick: () => { } },
                            { label: "Share", icon: Share2, onClick: () => { } },
                            { label: "Delete", icon: Trash2, danger: true, onClick: () => { } },
                        ]}
                    />
                </div>
            </div>

            {/* Divider */}
            {showDivider && <div className="h-px bg-[#aac4bc] w-full mt-2" />}
        </div>
    );
}
