import { Plus } from "lucide-react";
import FaqItem from "./FaqItem";

type FaqSectionProps = {
    title: string;
    questions?: string[];
};

export default function FaqSection({ title, questions = [] }: FaqSectionProps) {
    return (
        <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-tight">{title}</h3>
            <div className="space-y-2">
                {questions.map((q, index) => (
                    <FaqItem key={index} question={q} />
                ))}
            </div>
            <button
                type="button"
                className="flex items-center justify-center gap-2 w-full py-3 text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all border border-dashed border-black/10 rounded-xl group"
            >
                <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Add New FAQ</span>
            </button>
        </div>
    );
}
