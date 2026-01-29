"use client";

import React from "react";
import FaqSection from "./components/FaqSection";
import QuestionAnwers from "./components/QuestionAnwers";
import { HomePageState } from "../../types";

interface FAQProps {
    data: HomePageState;
    updateFaqData: (updates: Partial<HomePageState['faq']>) => void;
}

export default function FAQ({ data, updateFaqData }: FAQProps) {
    return (
        <div className="flex flex-col gap-6">
            <FaqSection
                data={data.faq}
                updateData={(updates) => updateFaqData({ ...data.faq, ...updates })}
            />
            <QuestionAnwers
                items={data.faq.items}
                updateItems={(items) => updateFaqData({ ...data.faq, items })}
            />
        </div>
    );
}


