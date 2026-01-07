import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/Selector";
import { ChevronRight, FileText } from "lucide-react";
import { useState } from "react";
import { ViewCampusLifeDrawer } from "./modals/ViewCampusLifeDrawer";

const facilityOptions = [
    { label: "Library", value: "library" },
    { label: "Laboratory", value: "laboratory" },
    { label: "Hostel", value: "hostel" },
    { label: "Sports", value: "sports" },
    { label: "Auditorium", value: "auditorium" },
];

const clubOptions = [
    { label: "Technical Clubs", value: "technical" },
    { label: "Cultural Clubs", value: "cultural" },
    { label: "Social Service", value: "social" },
    { label: "Sports Clubs", value: "sports_club" },
];

export default function CampusLife() {
    const [facilities, setFacilities] = useState("");
    const [clubs, setClubs] = useState("");
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <div className="space-y-6 w-full pb-6">
            <div className="grid grid-cols-2 gap-4">
                <FormField label="Facilities" name="facilities">
                    <Select
                        value={facilities}
                        onValueChange={setFacilities}
                        placeholder="Select Facilities"
                        options={facilityOptions}
                    />
                </FormField>
                <FormField label="Clubs & Societies" name="clubs">
                    <Select
                        value={clubs}
                        onValueChange={setClubs}
                        placeholder="Select Clubs & Societies"
                        options={clubOptions}
                    />
                </FormField>
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Campus Life</h3>
                <div className="grid grid-cols-2 gap-3">
                    <Input
                        placeholder="eg:Technical Clubs"
                        className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    <Input
                        placeholder="eg:Technical Clubs"
                        className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    <Input
                        placeholder="eg:Technical Clubs"
                        className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    <Input
                        placeholder="eg:Technical Clubs"
                        className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                </div>
            </div>

            <FormField label="Description" name="description">
                <textarea
                    id="description"
                    placeholder="Write a short Description"
                    className="w-full min-h-[120px] p-3 rounded-lg border border-black/10 bg-white/70 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 transition-all resize-none"
                />
            </FormField>

            <div className="space-y-2">
                <input
                    type="file"
                    id="brochure-upload"
                    className="hidden"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            setSelectedFile(file.name);
                        }
                    }}
                />
                <div
                    onClick={() => document.getElementById("brochure-upload")?.click()}
                    className="border border-dashed border-gray-300 rounded-xl p-8 bg-white/50 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                        <FileText className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">
                            {selectedFile ? selectedFile : "Drag & drop your brochure here"}
                        </p>
                        <p className="text-xs text-gray-400">Max size: 10 MB</p>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="flex items-center justify-center gap-2 w-full py-4 text-gray-600 hover:text-gray-900 transition-colors group cursor-pointer"
            >
                <span className="text-sm font-semibold">View Added Campus Life</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <ViewCampusLifeDrawer
                open={isDrawerOpen}
                onOpenChange={setIsDrawerOpen}
            />
        </div>
    );
}
