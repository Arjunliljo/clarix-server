import ContentWrapper from "@/components/Ui/ContentWrapper";

const careerPaths = [
  {
    id: 1,
    title: "Software Engineer / Software Developer",
    description:
      "Design, build, and maintain software applications, systems, and products. Work with programming languages, frameworks, and development tools to create scalable solutions.",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    description:
      "Work on front-end + back-end development. Build websites, apps, and enterprise-level applications from start to finish.",
  },
  {
    id: 3,
    title: "AI & Machine Learning Engineer",
    description:
      "Build intelligent systems that learn from data. Work on algorithms, automation, deep learning, NLP, and real-time AI solutions.",
  },
  {
    id: 4,
    title: "Data Scientist / Data Analyst",
    description:
      "Analyze large datasets to extract insights, build predictive models, and support decision-making. One of the fastest-growing tech career paths.",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    description:
      "Collaborate with development and operations teams to automate and streamline processes. Focus on CI/CD, infrastructure as code, and system monitoring.",
  },
  {
    id: 6,
    title: "UX/UI Designer",
    description:
      "Create intuitive and engaging user interfaces and experiences. Conduct user research, wireframing, and prototyping to enhance product usability.",
  },
  {
    id: 7,
    title: "Cybersecurity Specialist",
    description:
      "Protect systems and networks from cyber threats. Implement security measures, conduct risk assessments, and respond to incidents.",
  },
  {
    id: 8,
    title: "Cloud Solutions Architect",
    description:
      "Design and manage cloud computing strategies. Migrate applications to the cloud, optimize performance, and ensure scalability.",
  },
  {
    id: 9,
    title: "Product Manager",
    description:
      "Oversee product development from conception to launch. Coordinate between teams, define product vision, and prioritize features based on user needs.",
  },
  {
    id: 10,
    title: "Data Scientist",
    description:
      "Analyze and interpret complex data sets. Utilize statistical techniques, machine learning, and data visualization to derive insights and inform decision-making.",
  },
  {
    id: 11,
    title: "Digital Marketing Specialist",
    description:
      "Develop and execute online marketing strategies. Leverage SEO, content marketing, and social media to enhance brand visibility and engagement.",
  },
  {
    id: 12,
    title: "Software Tester",
    description:
      "Ensure software quality through systematic testing. Design test cases, execute tests, and document results to identify and resolve defects.",
  },
];

const recruiters = [
  { id: 1, name: "Netflix", logo: null },
  { id: 2, name: "Amazon", logo: "/dummyImg/amazon.svg" },
  { id: 3, name: "Adobe", logo: null },
  { id: 4, name: "Airwallex", logo: null },
  { id: 5, name: "monday.com", logo: null },
  { id: 6, name: "Calendly", logo: null },
];

export default function CareerPathsSection() {
  return (
    <section className="w-full bg-white py-16">
      <ContentWrapper className="flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[32px] md:text-[40px] lg:text-[48px] tracking-[-0.96px]">
            Career Paths & Future Opportunities
          </h2>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92] max-w-[332px]">
            Job roles vary based on college, specialization, and placement performance
          </p>
        </div>

        {/* Career Paths Grid */}
        <div className="flex flex-col gap-[14px]">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
            {careerPaths.slice(0, 4).map((path) => (
              <div
                key={path.id}
                className="bg-[#f6f7ff] rounded-[20px] p-6 h-[224px] flex flex-col gap-6"
              >
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px]">
                  {path.title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {path.description}
                </p>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
            {careerPaths.slice(4, 8).map((path) => (
              <div
                key={path.id}
                className="bg-[#f6f7ff] rounded-[20px] p-6 h-[224px] flex flex-col gap-6"
              >
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px]">
                  {path.title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {path.description}
                </p>
              </div>
            ))}
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[14px]">
            {careerPaths.slice(8, 12).map((path) => (
              <div
                key={path.id}
                className="bg-[#f6f7ff] rounded-[20px] p-6 h-[224px] flex flex-col gap-6"
              >
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] tracking-[-0.48px]">
                  {path.title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {path.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Recruiters Section */}
        <div className="flex flex-col gap-[22px] items-center mt-10">
          <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[24px] text-center tracking-[-0.48px]">
            Top Recruiters
          </h3>
          <div className="flex flex-wrap gap-[22px] items-center justify-center">
            {recruiters.map((recruiter) => (
              <div
                key={recruiter.id}
                className="bg-white h-[40px] rounded-[6px] w-[100px] flex items-center justify-center"
              >
                {recruiter.logo ? (
                  <img
                    src={recruiter.logo}
                    alt={recruiter.name}
                    className="h-full w-full object-contain p-2"
                  />
                ) : (
                  <span className="font-poppins text-[12px] text-[#767e92]">
                    {recruiter.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
