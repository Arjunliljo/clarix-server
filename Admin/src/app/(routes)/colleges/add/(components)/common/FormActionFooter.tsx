import { ArrowLeft, ArrowRight, Save } from "lucide-react";

type FormActionFooterProps = {
    onBack?: () => void;
    onNext?: () => void;
    isFirstTab?: boolean;
    isLastTab?: boolean;
};

export default function FormActionFooter({
    onBack,
    onNext,
    isFirstTab = false,
    isLastTab = false,
}: FormActionFooterProps) {
    return (
        <div className="flex items-center justify-between bg-white py-4">
            <button
                onClick={onBack}
                disabled={isFirstTab}
                className={`flex items-center gap-2 ${isFirstTab ? "text-gray-300 cursor-not-allowed" : "text-gray-700 hover:text-black"
                    }`}
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back</span>
            </button>

            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 text-gray-700 hover:text-black">
                    <Save className="w-4 h-4" />
                    <span className="text-sm font-medium">Save Draft</span>
                </button>

                <button
                    onClick={onNext}
                    className="flex items-center gap-2 bg-emerald-500 text-white px-4 h-9 rounded-lg hover:bg-emerald-600"
                >
                    <span className="text-sm font-medium">{isLastTab ? "Submit" : "Next"}</span>
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}