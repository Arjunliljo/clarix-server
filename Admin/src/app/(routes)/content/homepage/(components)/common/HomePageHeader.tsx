import { ArrowLeft, Eye, Rocket, Save } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useRouter } from "next/navigation";

export function HomePageHeader() {
    const router = useRouter();

    return (
        <div className="flex items-center justify-between py-4 bg-white border-b sticky top-0 z-10 px-6">
            <div className="flex items-center gap-3">
                <button
                    onClick={() => router.back()}
                    className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-[#364440]" />
                </button>
                <h1 className="text-lg font-medium text-[#364440]">Home Page</h1>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" className="gap-2 text-[#364440] hover:bg-gray-50 h-9 font-normal">
                    <Save className="w-4 h-4" />
                    Save Draft
                </Button>
                <Button variant="ghost" className="gap-2 text-[#364440] hover:bg-gray-50 h-9 font-normal">
                    <Eye className="w-4 h-4" />
                    Preview
                </Button>
                <Button className="gap-2 bg-[#0dba85] hover:bg-[#0aa67bd2] text-white h-9 px-6 rounded-md font-normal">
                    Publish
                    <Rocket className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
