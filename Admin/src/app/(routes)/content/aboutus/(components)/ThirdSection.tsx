"use client";

import React, { useState } from "react";
import { Type, Plus } from "lucide-react";
import { ContentSection, CounterField } from "@/src/components/ui/ContentSection";
import { cn } from "@/lib/utils";

interface CardData {
    id: number;
    title: string;
    description: string;
    icon?: string;
}

export default function ThirdSection() {
    const [isEnabled, setIsEnabled] = useState(true);
    const [headline, setHeadline] = useState("What Clarix Offers");
    const [paragraph, setParagraph] = useState("");
    const [cards, setCards] = useState<CardData[]>([
        {
            id: 1,
            title: "Search Colleges & Courses",
            description: "Discover the perfect college and course with advanced filters and personalized recommendations."
        },
        {
            id: 2,
            title: "",
            description: ""
        }
    ]);

    const addCard = () => {
        setCards([...cards, { id: Date.now(), title: "", description: "" }]);
    };

    const updateCard = (id: number, field: keyof CardData, value: string) => {
        setCards(cards.map(card => card.id === id ? { ...card, [field]: value } : card));
    };

    return (
        <ContentSection
            id="about-third-section"
            title="Third Section"
            description="Main text that appears prominently in the who we are section"
            icon={<Type className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-6">
                <CounterField
                    label="Primary Headline"
                    value={headline}
                    onChange={setHeadline}
                    maxLength={100}
                    placeholder="Enter primary headline"
                />

                <CounterField
                    label="Paragraph"
                    value={paragraph}
                    onChange={setParagraph}
                    maxLength={1000}
                    placeholder="Enter rich text content..."
                    isTextArea
                    className="min-h-[150px]"
                />

                <div className="grid grid-cols-2 gap-4">
                    {cards.map((card, index) => (
                        <div key={card.id} className="space-y-3">
                            <label className="text-sm font-medium text-[#364440]">Card {index + 1}</label>
                            <div className="bg-[#fdfdfd] border border-[#DEE7E4] rounded-[12px] p-4 space-y-3">
                                <input
                                    type="text"
                                    value={card.title}
                                    onChange={(e) => updateCard(card.id, "title", e.target.value)}
                                    placeholder="Enter title"
                                    className="w-full bg-transparent text-sm font-semibold text-[#364440] placeholder:text-[#868F8B] outline-none"
                                />
                                <textarea
                                    value={card.description}
                                    onChange={(e) => updateCard(card.id, "description", e.target.value)}
                                    placeholder="Enter a specification (press Enter for next point)"
                                    className="w-full bg-transparent text-xs text-[#868F8B] placeholder:text-[#868F8B] outline-none resize-none h-16"
                                />
                                <button className="w-[120px] py-1.5 border border-dashed border-[#A6C3B9] rounded-[8px] flex items-center justify-center gap-1.5 text-[11px] text-[#364440] hover:bg-gray-50 transition-colors">
                                    <Plus className="w-3.5 h-3.5" />
                                    Add Icon
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-1/2">
                    <button
                        onClick={addCard}
                        className="w-full py-2.5 border border-dashed border-[#A6C3B9] rounded-[10px] flex items-center justify-center gap-2 text-sm text-[#364440] hover:bg-gray-50 transition-colors mt-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Card
                    </button>
                </div>

                <div className="flex justify-end pt-2">
                    <span className="text-[11px] text-[#868F8B]">08/10 characters</span>
                </div>
            </div>
        </ContentSection>
    );
}
