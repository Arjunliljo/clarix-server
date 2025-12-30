import ContentWrapper from "@/components/Ui/ContentWrapper";

const learningItems = [
  {
    id: 1,
    title: "Build Strong Foundations in Programming & Algorithms",
    description:
      "You will learn how to think like an engineer by mastering programming fundamentals and algorithmic problem-solving. This includes writing efficient code, understanding computational logic, and solving complex technical challenges using structured thinking. Programming languages like C, C++, Python, and Java help build a solid technical base for advanced topics.",
  },
  {
    id: 2,
    title: "Learn Core Computer Science Subjects (DSA, OOPS, DBMS, OS, CN)",
    description:
      "Gain deep knowledge in important subjects such as Data Structures, Object-Oriented Programming, Databases, Operating Systems, and Networking. These subjects teach you how computers work internally, how software interacts with hardware, and how to design efficient and scalable systems.",
  },
  {
    id: 3,
    title: "Master Web Development Technologies (HTML, CSS, JavaScript)",
    description:
      "Discover the essential building blocks of web development through hands-on experience with HTML, CSS, and JavaScript. You'll learn to create responsive and interactive web applications, understand design principles, and leverage modern libraries and frameworks to enhance user experience.",
  },
  {
    id: 4,
    title: "Explore Software Development Methodologies (Agile, DevOps)",
    description:
      "Understand various software development methodologies such as Agile and DevOps that promote collaboration, efficiency, and continuous feedback. You will learn how to manage projects effectively, communicate with team members, and integrate development and operations for smoother workflows.",
  },
  {
    id: 5,
    title: "Dive into Mobile App Development (iOS & Android)",
    description:
      "Learn the principles of mobile application development for both iOS and Android platforms. This includes understanding mobile UI/UX design, leveraging native features, and using frameworks like React Native or Flutter to build cross-platform applications.",
  },
  {
    id: 6,
    title: "Understand Cloud Computing & Deployment Strategies",
    description:
      "Get acquainted with cloud computing concepts and deployment strategies. This will cover working with cloud platforms such as AWS and Azure, understanding cloud architectures, and implementing scalable and resilient applications in the cloud environment.",
  },
];

// Checkmark Icon Component
const CheckmarkIcon = () => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 21 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <path
      d="M17.5 5.25L8.75 14L4.375 9.625"
      stroke="#513392"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function WhatWillYouLearn() {
  return (
    <section className="w-full bg-[#FDFDFD] py-16">
      <ContentWrapper className="flex flex-col gap-20 items-center">
        {/* Header */}
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="font-helvetica font-medium leading-[48px] text-[#162447] text-[32px] md:text-[40px] lg:text-[48px] tracking-[-0.96px]">
            What Will You Learn?
          </h2>
          <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
            Every module is crafted to match industry requirements
          </p>
        </div>

        {/* Learning Items Grid */}
        <div className="w-full flex flex-col gap-[47px]">
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[120px]">
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[0].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[0].description}
                </p>
              </div>
            </div>
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[1].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[1].description}
                </p>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[120px]">
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[2].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[2].description}
                </p>
              </div>
            </div>
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[3].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[3].description}
                </p>
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[120px]">
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[4].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[4].description}
                </p>
              </div>
            </div>
            <div className="flex gap-[10px] items-start">
              <div className="shrink-0 mt-1">
                <CheckmarkIcon />
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] tracking-[-0.4px]">
                  {learningItems[5].title}
                </h3>
                <p className="font-poppins text-[16px] leading-[20px] text-[#767e92]">
                  {learningItems[5].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </section>
  );
}
