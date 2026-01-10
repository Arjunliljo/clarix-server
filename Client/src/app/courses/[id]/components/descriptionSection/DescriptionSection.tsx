import ContentWrapper from "@/components/Ui/ContentWrapper";
import Image from "next/image";
import DescriptionImg from "../../../../../../public/images/coursedescr.png";

export default function DescriptionSection() {
  return (
    <section className="w-full bg-[#FDFDFD] py-16">
      <ContentWrapper className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-[118px]">
        <div className="w-full lg:max-w-[700px] flex flex-col gap-6">
          <h2 className="text-[#162447] text-[32px] md:text-[40px] lg:text-[48px] leading-[40px] md:leading-[44px] lg:leading-[48px] font-medium tracking-[-0.06em]">
            Description
          </h2>
          <div className="text-[#767E92] text-[14px] md:text-[15px] lg:text-[16px] leading-[20px] space-y-4">
            <p>
              The B.Tech in Computer Science &amp; Engineering (CSE) is a
              four-year undergraduate program designed to provide a strong
              foundation in computational theory, software development, and
              advanced technological systems. The course blends core engineering
              principles with modern computing concepts such as algorithms, data
              structures, databases, operating systems, computer networks, cloud
              computing, artificial intelligence, machine learning,
              cybersecurity, and web technologies.
            </p>
            <p>
              Students gain hands-on exposure through laboratory sessions,
              coding practice, real-world projects, internships, and industry
              collaborations. The program emphasises analytical thinking,
              problem-solving, teamwork, and innovation—key skills required for
              emerging careers in technology. Graduates of this program are
              equipped to design intelligent systems, develop scalable
              applications, manage databases and networks, and contribute to
              cutting-edge research and development across various domains.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-[557px] h-[260px] md:h-[320px] lg:h-[377px] rounded-[20px] overflow-hidden">
          <div className="relative w-full h-full rounded-[20px] bg-gradient-to-br from-[#160340] to-[#513392]">
            <Image
              src={DescriptionImg}
              alt="Course description"
              fill
              className="rounded-[20px] object-cover opacity-90"
            />
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
