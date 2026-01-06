import { ArrowLeft, ArrowRight, Save } from "lucide-react";

export default function FormActionFooter() {
    return (
        <div className="flex items-center justify-between pt-6  bg-white">
            {/* Back Button */}
            <button className="flex items-center gap-2 text-gray-700 hover:text-black">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back</span>
            </button>

            <div className="flex items-center gap-4">
                {/* Save Draft */}
                <button className="flex items-center gap-2 text-gray-700 hover:text-black">
                    <Save className="w-4 h-4" />
                    <span className="text-sm font-medium">Save Draft</span>
                </button>

                {/* Next Button */}
                <button className="flex items-center gap-2 bg-emerald-500 text-white px-4 h-9 rounded-lg hover:bg-emerald-600">
                    <span className="text-sm font-medium">Next</span>
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    )
}