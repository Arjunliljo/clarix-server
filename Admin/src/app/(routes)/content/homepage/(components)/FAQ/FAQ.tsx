"use client";

import React from "react";
import FaqSection from "./components/FaqSection";
import QuestionAnwers from "./components/QuestionAnwers";

export default function FAQ() {
    return (
        <div className="flex flex-col gap-6">
            <FaqSection />
            <QuestionAnwers />
        </div>
    );
}


