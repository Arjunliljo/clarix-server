import Image from "next/image";
import { Button } from "@/components/common/Button";
import {
  ClockIcon,
  GraphUpIcon,
  GraduationCapIcon,
  VerifyIcon,
} from "@/components/common/Icons";



// title = "B.Tech in Computer Science and Engineering",
//   duration = "4 years",
//   fees = "₹1.5 LPA",
//   seats = "100",
//   eligibilityShort = "10+2 with 60%",
//   eligibilityDetail = "10+2 with Physics, Chemistry, Maths (60%)",
//   imageSrc = "/DummycourseImage.png",

export default function CourseCard({
  course
}: any) {

  console.log(course, "course")
  return (
    <div className="bg-white rounded-[20px] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.05)] max-w-[21rem]">
      <div className="w-full flex justify-center pt-4">
        <div className="relative h-[192px] w-[310px]">
          <Image
            src={course?.cardImage || "/DummycourseImage.png"}
            alt={course?.name}
            fill
            className="object-cover rounded-[10px]"
          />
        </div>
      </div>

      <div className="p-[22px]">
        <h3 className="font-helvetica text-[20px] leading-[21px] tracking-[-0.4px] text-[#141219] max-w-[208px]">
          {course?.name}
        </h3>

        <div className="mt-5 flex flex-wrap gap-4 text-[13px] text-[var(--text-sub)]">
          <InfoPill label={course?.duration} Icon={ClockIcon} />
          <InfoPill label={course?.fees} Icon={GraphUpIcon} />
          <InfoPill label={course?.seats || 50} Icon={GraduationCapIcon} />
          <InfoPill label={course?.type} Icon={VerifyIcon} />
        </div>

        <div className="mt-5 h-px w-full bg-[#e2e4e8]" />

        <div className="mt-3 flex flex-col gap-2 text-[16px] leading-5">
          <p className="text-[var(--text-sub)]">Eligibility:</p>
          {course?.eligibility?.map((item: any) => (
            <p className="text-[var(--text-headline)]">{item}</p>
          ))}
        </div>

        <div className="mt-4">
          <Button
            variant="primary"
            size="md"
            className="rounded-[30px] px-4 py-[5px] flex items-center gap-3"
          >
            Course Details <span className="text-lg">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

type InfoPillProps = {
  label: string;
  Icon: React.ElementType;
};

function InfoPill({ label, Icon }: InfoPillProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="bg-[var(--background)] rounded-full p-1.5 flex items-center justify-center">
        <Icon width={14} height={14} fill="var(--primary-color)" />
      </div>
      <p>{label}</p>
    </div>
  );
}