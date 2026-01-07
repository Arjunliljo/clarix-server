"use client";

import { useParams } from "next/navigation";
import ContentWrapper from "@/components/Ui/ContentWrapper";
import BlogDetailHero from "./components/BlogDetailHero";
import BlogContent from "./components/BlogContent";
import BlogTable from "./components/BlogTable";
import SimilarArticles from "./components/SimilarArticles";
import FAQ from "@/app/components/common/FAQ";
import Contact from "@/app/components/common/Contact/Contact";

// Dummy data - replace with actual API call
const blogData = {
  4: {
    id: 4,
    category: "Blog",
    date: "July 25, 2025",
    title: "List of Colleges for 60-70 Percentile in JEE Main 2026",
    content:
      "List of Colleges Expected for 35,000 Rank in JEE Main 2026: Candidates obtaining a JEE Main rank of 35,000 can secure admission into the prestigious colleges in the country such as NIT Calicut, NIT Rourkela & NIT Sikkim amongst others. A rank of 35,000 in JEE Main 2026 exam is considered to be an above average rank keeping in mind the difficulty level maintained by the National Testing Agency. With the JEE Main 2026 rank of 35,000 candidates can expect to secure admission in the eminent engineering colleges via the JoSAA Counselling. Candidates can check this article to have a clear idea about the list of colleges for 35,000 rank in JEE Main 2026. This data has been presented based upon the previous year cutoff data released by the Joint Seat Allocation Authority (JoSAA). All the candidates are advised to consider the below provided information as a basic reference to predict their chances of admission.",
    imageUrl: "/dummyimg/blogcard.png",
    tableRows: [
      {
        college: "NIT Calicut",
        course: "Bio Technology",
        category: "Open",
        categoryColor: "#00d647",
        categoryBgColor: "rgba(0,214,71,0.15)",
      },
      {
        college: "NIT Jamshedpur",
        course: "Civil Engineering",
        category: "Open",
        categoryColor: "#ff8b06",
        categoryBgColor: "rgba(255,139,6,0.14)",
      },
      {
        college: "NIT Surathkal",
        course: "Computer Science",
        category: "OBC-NCL",
        categoryColor: "#952121",
        categoryBgColor: "rgba(214,0,0,0.15)",
      },
      {
        college: "NIT Durgapur",
        course: "Electrical Engineering",
        category: "Open",
        categoryColor: "#ff8b06",
        categoryBgColor: "rgba(255,139,6,0.14)",
      },
      {
        college: "NIT Warangal",
        course: "Mechanical Engineering",
        category: "Open",
        categoryColor: "#21954d",
        categoryBgColor: "rgba(0,214,71,0.15)",
      },
      {
        college: "NIT Tiruchirappalli",
        course: "Chemical Engineering",
        category: "ST",
        categoryColor: "#8d2195",
        categoryBgColor: "rgba(255,6,251,0.14)",
      },
      {
        college: "NIT Raipur",
        course: "Information Technology",
        category: "Open",
        categoryColor: "#21954d",
        categoryBgColor: "rgba(0,214,71,0.15)",
      },
      {
        college: "NIT Patna",
        course: "Electronics and Communication",
        category: "Open",
        categoryColor: "#ff8b06",
        categoryBgColor: "rgba(255,139,6,0.14)",
      },
      {
        college: "NIT Delhi",
        course: "Structural Engineering",
        category: "Open",
        categoryColor: "#21954d",
        categoryBgColor: "rgba(0,214,71,0.15)",
      },
      {
        college: "NIT Kurukshetra",
        course: "Production Engineering",
        category: "Open",
        categoryColor: "#ff8b06",
        categoryBgColor: "rgba(255,139,6,0.14)",
      },
    ],
    additionalContent: [
      {
        title: "35,000 Rank in JEE Mains Percentile 2026",
        content:
          "The National Testing Agency (NTA) releases the result of JEE Main 2026 in the form of percentile. Candidates can check the details related to the expected percentile for a rank of 35,000 in JEE Mains percentile. According to the previous year trends and analysis, a rank of 35,000 in JEE Main 2026 can account to a percentile score of around 94. Candidates can also go through the link provided below to have an idea about the JEE Main 2026 Marks vs Percentile vs Rank.",
      },
    ],
    conclusion:
      "Candidates are suggested to fill as many choices as possible during the JoSAA counselling 2026 to increase their chances of securing admission into the colleges accepting 35,000 rank in JEE Main 2026. We hope that this article has been of some help in making candidates aware about the list of Colleges expected for 35,000 Rank in JEE Main 2026. Also read |",
  },
};

// All blogs for similar articles
const allBlogs = [
  {
    id: 4,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 25, 2025",
    title: "List of Colleges for 60-70 Percentile in JEE Main 2026",
  },
  {
    id: 5,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 26, 2025",
    title: "Top Engineering Colleges Accepting JEE Main Scores",
  },
  {
    id: 6,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 27, 2025",
    title: "Colleges with Lower Cut-Offs for JEE Main Candidates",
  },
  {
    id: 7,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 28, 2025",
    title: "Best Private Colleges for JEE Main Aspirants",
  },
  {
    id: 8,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 29, 2025",
    title: "Emerging Engineering Colleges in India",
  },
  {
    id: 9,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 30, 2025",
    title: "Colleges Offering Direct Admission for JEE Main",
  },
  {
    id: 10,
    imageUrl: "/dummyimg/blogcard.png",
    date: "July 31, 2025",
    title: "Top Government Colleges for JEE Main Scores",
  },
  {
    id: 11,
    imageUrl: "/dummyimg/blogcard.png",
    date: "August 1, 2025",
    title: "Colleges with Special Scholarships for JEE Students",
  },
];

// FAQ data
const blogFAQs = [
  {
    question: "How can I apply for admission to this college?",
    answer: "The B.Tech program is 4 years long, divided into 8 semesters.",
  },
  {
    question: "Are internships mandatory?",
    answer: "Yes, internships are mandatory for all students.",
  },
  {
    question: "What is the fee structure for the B.Tech program?",
    answer: "The fee structure varies by college and category.",
  },
  {
    question: "Are there any scholarships available for students?",
    answer: "Yes, various scholarships are available based on merit and need.",
  },
  {
    question: "What are the placement opportunities like for graduates?",
    answer:
      "Placement opportunities are excellent with top companies recruiting from these colleges.",
  },
];

export default function BlogDetailPage() {
  const params = useParams();
  const blogId = params?.id ? parseInt(params.id as string) : 4;

  // Find blog by ID or use default
  const blog = blogData[blogId as keyof typeof blogData] || blogData[4];

  return (
    <div className="bg-[#fdfdfd] min-h-screen">
      {/* Hero Section */}
      <BlogDetailHero
        category={blog.category}
        date={blog.date}
        title={blog.title}
      />

      {/* Main Content */}
      <ContentWrapper className="py-16">
        <div className="flex flex-col gap-[40px] items-center">
          {/* Main Content Text */}
          <BlogContent content={blog.content} imageUrl={blog.imageUrl} />

          {/* Guide Section */}
          <div className="flex flex-col gap-[30px] max-w-[930px]">
            {blog.additionalContent?.map((section, index) => (
              <div key={index} className="flex flex-col gap-[30px]">
                <h2 className="font-helvetica font-medium leading-[28px] text-[#162447] text-[20px] md:text-[24px] tracking-[-0.48px]">
                  {section.title}
                </h2>
                <p className="font-helvetica font-normal leading-[28px] text-[#767e92] text-[16px] md:text-[20px] tracking-[-0.4px]">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          {/* Table */}
          {blog.tableRows && blog.tableRows.length > 0 && (
            <BlogTable rows={blog.tableRows} />
          )}

          {/* Conclusion */}
          {blog.conclusion && (
            <p className="font-helvetica font-normal leading-[28px] text-[#767e92] text-[16px] md:text-[20px] tracking-[-0.4px] max-w-[930px]">
              {blog.conclusion}
            </p>
          )}

          {/* FAQ Section */}
          <div className="w-full max-w-[900px]">
            <FAQ questions={blogFAQs} variant="accordion" />
          </div>

          {/* Similar Articles */}
          <div className="w-full">
            <SimilarArticles articles={allBlogs} currentArticleId={blogId} />
          </div>
        </div>
      </ContentWrapper>

      {/* Contact Section */}
      <div className="bg-gradient-to-b from-[#f6f7ff] to-[rgba(248,249,254,0)] py-16">
        <Contact />
      </div>
    </div>
  );
}
