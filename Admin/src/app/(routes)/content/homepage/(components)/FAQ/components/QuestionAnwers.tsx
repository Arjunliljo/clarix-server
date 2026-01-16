"use client";

import React, { useState } from "react";
import { HelpCircle } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";

export default function QuestionAnwers() {
    const [faqs, setFaqs] = useState([
        {
            id: 1,
            isEnabled: true,
            question: "How can I apply for admission to this college?",
            answer: "The B.Tech program is 4 years long, divided into 8 semesters.The B.Tech program is 4 years long, divided into 8 semesters.The B.Tech program is 4 years long, divided into 8 semesters."
        },

    ]);

    const updateFaq = (id: number, field: string, value: any) => {
        setFaqs(faqs.map(faq => faq.id === id ? { ...faq, [field]: value } : faq));
    };

    return (
        <div className="space-y-6">
            {faqs.map((faq, index) => (
                <ContentSection
                    key={faq.id}
                    id={`faq-${faq.id}`}
                    title={`Faq ${index + 1}`}
                    description="Frequently Asked Questions"
                    icon={<HelpCircle className="w-4 h-4 text-[#10B981]" />}
                    isEnabled={faq.isEnabled}
                    onToggle={(enabled) => updateFaq(faq.id, "isEnabled", enabled)}
                >
                    <div className="space-y-6">
                        <CounterField
                            label="Question"
                            value={faq.question}
                            onChange={(val) => updateFaq(faq.id, "question", val)}
                            maxLength={100}
                            placeholder="Enter the question"
                        />

                        <CounterField
                            label="Answer"
                            value={faq.answer}
                            onChange={(val) => updateFaq(faq.id, "answer", val)}
                            maxLength={300}
                            placeholder="Enter the answer"
                            isTextArea
                        />
                    </div>
                </ContentSection>
            ))}
        </div>
    );
}
