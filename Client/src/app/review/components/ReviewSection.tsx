"use client";


interface ReviewSectionProps {
    formData: any;
    setFormData: (data: any) => void;
}

export default function ReviewSection({ formData, setFormData }: ReviewSectionProps) {

    return (
        <div className="bg-white rounded-[20px] shadow-[1px_6px_41px_0px_rgba(0,0,0,0.04)] p-[30px] flex flex-col gap-[20px]">
            {/* Header */}
            <div className="flex flex-col gap-2">
                <h2 className="font-helvetica text-[24px] font-medium leading-[28px] tracking-[-0.48px] text-[#101828]">
                    Your Detailed Review
                </h2>
                <p className="font-inter text-[16px] leading-[24px] text-[#4a5565]">
                    Share real details about faculty, placements, hostels, or campus life.
                </p>
            </div>

            {/* Text Area */}
            <div className="flex flex-col gap-2">
                <textarea
                    className="w-full h-[274px] bg-[#fdfdfd] border border-[#ededed] rounded-[16px] p-5 text-[16px] leading-[24px] text-[#101828] placeholder:text-[#767e92] focus:outline-none focus:border-[#513392] resize-none font-inter"
                    placeholder="What did you like? What could be improved? Share your honest experience..."
                    value={formData.content || ''}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, content: e.target.value }))}
                />
                <div className="flex justify-end">
                    <span className="font-inter text-[14px] text-[#767e92]">
                        {(formData.content || '').split(/\s+/).filter(Boolean).length} / 150 words minimum
                    </span>
                </div>
            </div>
        </div>
    );
}