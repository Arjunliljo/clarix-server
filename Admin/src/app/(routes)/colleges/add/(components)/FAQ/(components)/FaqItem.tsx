import { Edit2, Trash2 } from "lucide-react";

type FaqItemProps = {
    question: string;
    onEdit?: () => void;
};

export default function FaqItem({ question, onEdit }: FaqItemProps) {
    return (
        <div className="flex items-center justify-between p-3 rounded-lg border border-black/10 bg-white group hover:border-emerald-500/30 transition-all">
            <span className="text-sm font-medium text-gray-600">{question}</span>
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={onEdit}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-md transition-all"
                >
                    <Edit2 className="w-4 h-4" />
                </button>
                <button type="button" className="p-1.5 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-all">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

