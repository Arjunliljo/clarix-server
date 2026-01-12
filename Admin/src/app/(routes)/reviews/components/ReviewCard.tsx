import { Building2, Calendar, Check, Star, X, MoreVertical, Trash2 } from "lucide-react";
import { ActionMenu } from "@/src/components/common/ActionMenu";
import { Button } from "@/src/components/ui/button";
import { StatusBadge } from "@/src/components/common/StatusBadge";

export default function ReviewCard() {
    return (
        <div className="bg-white border-[#dee7e4] border-[0.5px] border-solid flex flex-col gap-[20px] items-start p-3 relative rounded-[20px] w-full">

            <div className="flex gap-[18px] items-start w-full">
                <div className="pt-1 shrink-0">
                    <input
                        type="checkbox"
                        className="appearance-none w-[14px] h-[14px] border-[0.5px] border-[#a6c3b9] rounded-[3px] cursor-pointer checked:bg-[#2d9a75] checked:border-[#2d9a75] relative flex items-center justify-center shrink-0 mt-2"
                    />
                </div>

                <div className="flex flex-col gap-2 flex-1 items-start">
                    <div className="flex justify-between items-center w-full gap-[12px]">
                        <div className="w-[70px] h-[68px] rounded-[16px] overflow-hidden shrink-0 relative bg-gray-100">
                            <img
                                src="/assets/user_avatar.png"
                                alt="College"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col gap-[2px] w-full">

                            <h3 className="font-medium text-base text-[#364440] leading-5">
                                Arjun Mehta
                            </h3>


                            <div className="flex items-center gap-[10px]">
                                <p className="text-xs text-[#868f8b] flex items-center gap-[2px]">
                                    <Building2 className="w-4 h-4" />  IIT Bombay
                                </p>
                                <p className="flex items-center gap-[2px] text-xs text-[#868f8b]">
                                    <Calendar className="w-4 h-4" />  2025-01-14
                                </p>
                            </div>


                        </div>
                        <div className="flex items-center gap-2">
                            <StatusBadge status="Pending" />
                            <ActionMenu
                                trigger={
                                    <button className="w-6 h-6 flex items-center justify-center cursor-pointer rounded">
                                        <MoreVertical className="w-4 h-4 text-[#364440]" />
                                    </button>
                                }
                                items={[
                                    { label: "Delete", icon: Trash2, danger: true, onClick: () => { } },
                                ]}
                            />
                        </div>
                    </div>


                    <p className="text-[14px] font-semibold text-[#364440] text-wrap max-w-[32rem]">
                        The college has world-class infrastructure with state-of-the-art labs and equipment. Faculty members are highly qualified and supportive.
                    </p>

                    <div className="flex items-center gap-[16px] mt-3">
                        <Button className="flex items-center gap-[6px] px-[12px] py-[6px] h-auto bg-[#e6fcf4] border-[0.5px] border-[#a9e6d2] rounded-[8px] hover:bg-[#d4f8ec] text-[#2d9a75] text-xs font-medium shadow-none hover:text-[#2d9a75]">
                            <Check className="w-3.5 h-3.5" />
                            Approve
                        </Button>

                        <Button className="flex items-center gap-[6px] px-[12px] py-[6px] h-auto bg-white border-[0.5px] border-[#ffc9c9] rounded-[8px] hover:bg-red-50 text-[#f63f3f] text-xs font-medium shadow-none hover:text-[#f63f3f]">
                            <X className="w-3.5 h-3.5" />
                            Reject
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}