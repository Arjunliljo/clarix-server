import { ChevronRight } from "lucide-react";
import { useState } from "react";
import GalleryUploadZone from "./components/GalleryUploadZone";
import ViewGalleryModal from "./modals/ViewGalleryModal";

type GalleryCategory = "Campus" | "Hostel" | "Labs" | "Events";

const categories: GalleryCategory[] = ["Campus", "Hostel", "Labs", "Events"];

interface GalleryProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}

export default function Gallery({ formData, onUpdate }: GalleryProps) {
    const [activeCategory, setActiveCategory] = useState<GalleryCategory>("Campus");
    const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

    const handleUpload = (files: FileList | null) => {
        if (!files) return;
        const fieldMap: any = {
            Campus: "campusImages",
            Hostel: "hostelImages",
            Labs: "labsImages",
            Events: "eventsImages",
        };
        const field = fieldMap[activeCategory];
        onUpdate(field, [...(formData[field] || []), ...Array.from(files)]);
    };

    return (
        <div className="space-y-10 w-full pb-6">
            {/* Category Tabs */}
            <div className="flex p-1 bg-white border border-black/5 rounded-xl w-fit">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeCategory === cat
                            ? "bg-emerald-500 text-white shadow-sm"
                            : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Category Images Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-800">{activeCategory} Images</h3>

                <GalleryUploadZone
                    id="gallery-upload"
                    title={`Upload multiple ${activeCategory.toLowerCase()} images`}
                    description="Up to 10 images • JPG, PNG up to 5MB each"
                    multiple={true}
                    variant="emerald"
                />

                <button
                    type="button"
                    onClick={() => setIsGalleryModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full py-2 text-gray-400 hover:text-gray-600 transition-colors group"
                >
                    <span className="text-sm font-medium">View Gallery</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* College Banner Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-800">College Banner</h3>

                <GalleryUploadZone
                    id="banner-upload"
                    title="Upload College Banner images"
                    description="Up to 10 images • JPG, PNG up to 5MB each"
                />
            </div>

            {/* Gallery Modal */}
            <ViewGalleryModal
                isOpen={isGalleryModalOpen}
                onClose={() => setIsGalleryModalOpen(false)}
            />
        </div>
    );
}
