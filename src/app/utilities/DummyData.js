import {
  BallIcon,
  BookIcon,
  CoffeeIcon,
  GraduationCapIcon,
  HostelIcon,
  LabIcon,
} from "@/components/common/Icons";

export const faqsDummyData = [
  {
    question: "How do I choose the best college?",
    answer:
      "Check rankings, placements, fees, student reviews, accreditation, and faculty experience. Consider factors like location, campus facilities, industry connections, and alumni network.",
  },
  {
    question: "Which stream has the highest placement?",
    answer:
      "Engineering, Computer Science, and Management streams often see higher placement rates, but it varies by college, specialization, and industry demand.",
  },
  {
    question: "Can I compare colleges on Clarix?",
    answer:
      "Yes, you can compare colleges on fees, cutoffs, approvals, placements, courses, and more to find the right match for your goals.",
  },
  {
    question: "Are all colleges verified?",
    answer:
      "We work with verified data sources, regulatory approvals, and authentic student reviews to ensure colleges listed on Clarix are credible.",
  },
  {
    question: "How do I apply?",
    answer:
      "You can explore a college, review its details, and follow the application or enquiry links provided for each institute on Clarix.",
  },
];

export const faqsSectionedData = [
  {
    sectionTitle: "Admission FAQs",
    questions: [
      {
        question: "How can I apply for admission to this college?",
        answer:
          "You can apply online through the college's official portal or the Clarix application link provided on this page.",
      },
      {
        question: "What entrance exams are accepted?",
        answer:
          "The college accepts scores from JEE Main, MHT-CET, and other state-level entrance exams. Specific requirements vary by course.",
      },
      {
        question: "What is the minimum eligibility for UG courses?",
        answer:
          "For undergraduate courses, you need to have completed 10+2 with a minimum of 50% aggregate marks in relevant subjects. Specific requirements may vary by course.",
      },
      {
        question: "Is there a management quota?",
        answer:
          "Yes, the college offers a management quota for certain seats. Please contact the admission office for details on availability and eligibility criteria.",
      },
    ],
  },
  {
    sectionTitle: "Courses FAQs",
    questions: [
      {
        question: "Are all courses approved by UGC/AICTE?",
        answer:
          "Yes, all listed programs are officially approved and regularly updated.",
      },
      {
        question: "Is the syllabus updated annually?",
        answer:
          "Yes, the curriculum is reviewed and updated annually to align with industry standards and technological advancements.",
      },
      {
        question: "Are there certificate or value-added courses?",
        answer:
          "Yes, the college offers various certificate and value-added courses in addition to regular degree programs. Check the course section for details.",
      },
    ],
  },
  {
    sectionTitle: "FEES & PAYMENT - FAQs",
    questions: [
      {
        question: "What is the annual tuition fee?",
        answer:
          "The annual tuition fee varies by course. Please refer to the fee structure section on this page for detailed information about specific programs.",
      },
      {
        question: "Are hostel and mess fees included in tuition?",
        answer:
          "No, hostel and mess fees are separate from tuition fees. They are charged additionally and can be paid separately.",
      },
      {
        question: "Can I pay the fees in installments?",
        answer:
          "Yes, the college offers flexible payment options including installment plans. Please contact the finance office for details on payment schedules.",
      },
    ],
  },
  {
    sectionTitle: "SCHOLARSHIPS - FAQS",
    questions: [
      {
        question: "What scholarships are available?",
        answer:
          "The college offers merit-based scholarships, need-based financial aid, sports scholarships, and special category scholarships. Details are available in the scholarships section.",
      },
      {
        question: "How do I know if I'm eligible?",
        answer:
          "Eligibility criteria vary by scholarship type. Check the scholarships section or contact the financial aid office for specific eligibility requirements.",
      },
      {
        question: "Are there fee waivers for economically weaker students?",
        answer:
          "Yes, the college provides fee waivers and financial assistance for economically weaker students based on income criteria and merit.",
      },
    ],
  },
];

export const FEE_TIMELINE_ITEMS = [
  { label: "B.Tech (CSE)", date: "₹120,000", duration: "4 years" },
  { label: "BBA", date: "₹75,000", duration: "3 years" },
  { label: "B.Sc", date: "₹55,000", duration: "3 years" },
  { label: "MBA", date: "₹180,000", duration: "2 years" },
  { label: "M.Tech (CSE)", date: "₹140,000", duration: "2 years" },
  { label: "M.Sc", date: "₹65,000", duration: "2 years" },
];

export const SCHOLARSHIP_ITEMS = [
  {
    label: "Merit Scholarship",
    date: "Top 10% students",
    duration: "Up to 50%",
  },
  {
    label: "Need-based Aid",
    date: "Family income < ₹3 LPA",
    duration: "Up to 100%",
  },
  {
    label: "Sports Quota",
    date: "State/National level",
    duration: "Up to 75%",
  },
  {
    label: "Girl Child Scholarship",
    date: "All female students",
    duration: "10%",
  },
  {
    label: "Artistic Excellence Grant",
    date: "Outstanding artistic talent",
    duration: "Up to 60%",
  },
  {
    label: "STEM Initiative Scholarship",
    date: "Pursuing STEM fields",
    duration: "Up to 30%",
  },
];

export const ANNUAL_FEE_ITEMS = [
  {
    label: "Avg Annual Tuition",
    date: "₹2,50,000",
    icon: <GraduationCapIcon width={24} height={24} />,
  },
  {
    label: "Hostel Fees",
    date: "₹80,000",
    icon: <HostelIcon width={24} height={24} />,
  },
  {
    label: "Mess Charges",
    date: "₹30,000",
    icon: <CoffeeIcon width={24} height={24} />,
  },
  {
    label: "Library Fees",
    date: "₹5,000",
    icon: <BookIcon width={24} height={24} />,
  },
  {
    label: "Laboratory Fees",
    date: "₹15,000",
    icon: <LabIcon width={24} height={24} />,
  },
  {
    label: "Sports Fees",
    date: "₹10,000",
    icon: <BallIcon width={24} height={24} />,
  },
];

export const PLACEMENT_TRENDS_STATS = [
  { year: "2020", salary: "₹6.5 LPA", percentage: 20 },
  { year: "2021", salary: "₹7.2 LPA", percentage: 30 },
  { year: "2022", salary: "₹7.8 LPA", percentage: 40 },
  { year: "2023", salary: "₹8.1 LPA", percentage: 50 },
  { year: "2024", salary: "₹8.5 LPA", percentage: 60 },
];

export const INTERNSHIP_OPPORTUNITIES_STATS = [
  { label: "Students with internships", value: "78%" },
  {
    label: "Average stipend",
    value: "₹25,000/month",
    isBadge: true,
    badgeColor: "green",
  },
  { label: "PPO conversion rate", value: "98%" },
];

export const ALUMNI_SUCCESS_STORIES_STATS = [
  { label: "Working at Fortune 500 ", value: "45%" },
  { label: "Entrepreneurs ", value: "12%" },
  { label: "Higher studies abroad", value: "28%" },
];

export const CAMPUS_LIFE_DATA = [
  {
    title: "Hostel Life",
    count: 1,
    pills: [
      "24/7 Security",
      "Wi-Fi Enabled",
      "Mess Facility",
      "Recreation Room",
    ],
    description:
      "Separate boys and girls hostels with 24/7 security, Wi-Fi, and recreational facilities. Well-furnished rooms with modern amenities.",
  },
  {
    title: "Labs & Classrooms",
    count: 2,
    pills: [
      "Smart Boards",
      "High-speed Internet",
      "Research Labs",
      "AC Classrooms",
    ],
    description:
      "State-of-the-art laboratories and smart classrooms equipped with latest technology and tools for hands-on learning.",
  },
  {
    title: "Clubs & Societies",
    count: 3,
    pills: [
      "Technical Clubs",
      "Cultural Societies",
      "Social Service",
      "Entrepreneurship",
    ],
    description:
      "Over 40+ active clubs covering technical, cultural, sports, and social activities. Students can join multiple clubs.",
  },
  {
    title: "Sports Activities",
    count: 4,
    pills: ["Cricket Ground", "Basketball Court", "Gym", "Indoor Games"],
    description:
      "Excellent sports infrastructure with indoor and outdoor facilities. Regular inter-college competitions and tournaments.",
  },
  {
    title: "Cultural Events",
    count: 5,
    pills: ["Annual Fest", "Tech Symposium", "Workshops", "Guest Lectures"],
    description:
      "State-of-the-art laboratories and smart classrooms equipped with latest technology and tools for hands-on learning.",
  },
  {
    title: "Innovation Lab",
    count: 6,
    pills: ["3D Printers", "IoT Lab", "Funding Support", "Mentorship"],
    description:
      "Dedicated innovation and incubation center with latest equipment. Support for student startups and research projects.",
  },
  {
    title: "Central Library",
    count: 7,
    pills: ["Digital Library", "E-Journals", "24/7 Access"],
    description:
      "Spacious library with 50,000+ books, journals, and digital resources. Air-conditioned reading halls with 500+ seating capacity.",
  },
  {
    title: "Cafeteria & Food Courts",
    count: 8,
    pills: ["Multi-cuisine", "Hygienic", "Affordable"],
    description:
      "Multiple food outlets serving variety of cuisines. Hygienic and affordable food options available throughout the day.",
  },
];

export const GALLERY_IMAGES = [
  "/Gallery_Dummy/image-1.png",
  "/Gallery_Dummy/image2.png",
  "/Gallery_Dummy/image3.png",
  "/Gallery_Dummy/image4.png",
  "/Gallery_Dummy/image5.png",
  "/Gallery_Dummy/image6.png",
];

export const FAQ_DUMMY_STUDENT_REVIEWS = [
  {
    name: "Rahul Verma",
    degree: "M.Sc Physics",
    university: "IISc Bangalore",
    review:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    degree: "B.Tech Computer Science",
    university: "IIT Delhi",
    review:
      "Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth. Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth .  Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    degree: "M.Sc Physics",
    university: "IISc Bangalore",
    review:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    degree: "M.Sc Physics",
    university: "IISc Bangalore",
    review:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    degree: "B.Tech Computer Science",
    university: "IIT Delhi",
    review:
      "Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth. Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth .  Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth Amazing faculty and excellent placement opportunities. The campus infrastructure is world-class and the peer learning environment really helps in overall growth",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    degree: "MA Economics",
    university: "JNU",
    review:
      "Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.Vibrant campus life with active student politics. The course curriculum is comprehensive and the faculty encourages critical thinking.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    degree: "M.Sc Physics",
    university: "IISc Bangalore",
    review:
      "Best research facilities in India. The professors are highly experienced and supportive. Great for those interested in pursuing research careers.",
    rating: 5,
  },
];


export const COURSES_LISTING_DATA = [
  {
    title: "B.Tech in Computer Science & Engineering",
    stream: "Engineering",
    type: "Degree (Full-Time)",
    entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
    topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
    topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
    collegesCount: 3521,
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    stream: "Engineering",
    type: "Degree (Full-Time)",
    entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
    topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
    topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
    collegesCount: 3521,
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    stream: "Engineering",
    type: "Degree (Full-Time)",
    entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
    topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
    topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
    collegesCount: 3521,
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    stream: "Engineering",
    type: "Degree (Full-Time)",
    entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
    topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
    topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
    collegesCount: 3521,
  },
  {
    title: "B.Tech in Computer Science & Engineering",
    stream: "Engineering",
    type: "Degree (Full-Time)",
    entranceExams: ["JEE Main", "JEE Advanced", "State CET", "CUET"],
    topSpecialisations: ["CSE", "ECE", "Mechanical", "IT", "Civil"],
    topColleges: ["IITs", "NITs", "VIT", "SRM", "MIT"],
    collegesCount: 3521,
  },
];

export const FAQ_COURSES = [
  {
    question: "Which course is best after 12th?",
    answer:
      "Check rankings, placements, fees, student reviews, accreditation, and faculty experience. Consider factors like location, campus facilities, industry connections, and alumni network.",
  },
  {
    question: "Which course offers the highest salary?",
    answer:
      "Courses in Engineering, Computer Science, Management, and emerging tech fields like Data Science and AI often offer higher salary potential, depending on college, skills, and industry demand.",
  },
  {
    question: "Which courses have no entrance exam?",
    answer:
      "Many diploma, certificate, and some degree programs offer direct admission based on 12th marks. Eligibility, cutoffs, and selection criteria vary by college and course.",
  },
  {
    question: "Which course is best for government jobs?",
    answer:
      "Degrees in fields like Arts, Commerce, Law, and Engineering are popular for government exams. The best course depends on your target exams such as UPSC, SSC, Bank, or State services.",
  },
  {
    question: "Which UG course is most popular?",
    answer:
      "B.Tech, B.Com, B.Sc, BA, BBA, and integrated law programs are among the most popular UG choices, but the right course depends on your interests, strengths, and career goals.",
  },
];