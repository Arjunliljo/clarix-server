import FaqSection from "./(components)/FaqSection";

export default function FAQ() {
    const sections = [
        {
            title: "Admission FAQs",
            questions: [
                "How can I apply for admission to this college?",
                "How can I apply for admission to this college?",
                "How can I apply for admission to this college?",
            ],
        },
        {
            title: "Courses FAQs",
            questions: ["How can I apply for admission to this college?"],
        },
        {
            title: "Fees & Payment — FAQs",
            questions: [],
        },
        {
            title: "Scholarships — FAQs",
            questions: [],
        },
    ];

    return (
        <div className="space-y-8 w-full pb-6">
            {sections.map((section, index) => (
                <FaqSection
                    key={index}
                    title={section.title}
                    questions={section.questions}
                />
            ))}
        </div>
    );
}

