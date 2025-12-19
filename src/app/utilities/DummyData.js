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
