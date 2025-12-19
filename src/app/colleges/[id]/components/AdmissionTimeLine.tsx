const DEFAULT_TIMELINE_ITEMS: TimelineItem[] = [
    { label: "Application Opens", date: "January 15, 2025" },
    { label: "Application Deadline", date: "February 20, 2025" },
    { label: "Entrance Exam (MHT-CET)", date: "March 5, 2025" },
    { label: "Merit List Announcement", date: "April 10, 2025" },
    { label: "Counselling Rounds", date: "May 25, 2025" },
    { label: "Academic Session Starts", date: "June 30, 2025" },
  ];


type TimelineItem = {
  label: string;
  date: string;
};

type AdmissionTimelineProps = {
  items?: TimelineItem[];
};

export default function AdmissionTimeline({
  items = DEFAULT_TIMELINE_ITEMS,
}: AdmissionTimelineProps) {
  return (
    <div className="bg-[var(--white-color)] rounded-[20px] shadow-[1px_3px_30px_0px_rgba(0,0,0,0.04)] w-full relative overflow-hidden">
      <div className="absolute bg-[var(--primary-light)] h-[59px] left-0 rounded-tl-[20px] rounded-tr-[20px] top-0 w-full" />
      <p className="absolute font-helvetica leading-[28px] left-[24px] text-[var(--text-headline)] text-[24px] whitespace-nowrap top-[18px] tracking-[-0.48px] font-medium">
        Admission Timeline
      </p>
      <div className="flex flex-col gap-[4px] items-start pt-[59px] px-[24px] pb-[24px]">
        {items.map((item, index) => (
          <div key={index} className="w-full">
            <div className="flex justify-between items-center leading-[28px] py-[15px] text-[var(--text-sub)] text-[20px] tracking-[-0.4px]">
              <p className="font-helvetica font-normal">{item.label}</p>
              <p className="font-helvetica font-medium">{item.date}</p>
            </div>
            {index < items.length - 1 && (
              <div className="h-px w-full bg-[var(--border)]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}