import { Trash2 } from "lucide-react";
import { Modal } from "@/src/components/ui/Modal";

// Sample gallery images
const sampleImages = [
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&auto=format&fit=crop&q=60",
];

interface ViewGalleryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ViewGalleryModal({ isOpen, onClose }: ViewGalleryModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="All"
        >
            <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                {/* Modal Header Actions */}
                <div className="flex justify-end pr-2">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <div className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                            <div className="w-2.5 h-2.5 rounded-[1px] bg-transparent group-hover:bg-emerald-500/20" />
                        </div>
                        <span className="text-sm font-medium text-gray-600">Select All</span>
                    </label>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-3 gap-4 pb-4">
                    {sampleImages.map((src, index) => (
                        <div key={index} className="relative aspect-[4/3] rounded-2xl overflow-hidden group/img border border-black/5 bg-gray-50 shadow-sm">
                            <img
                                src={src}
                                alt={`Gallery item ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/5 group-hover/img:bg-black/20 transition-colors" />

                            <button
                                type="button"
                                className="absolute bottom-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 shadow-lg opacity-0 group-hover/img:opacity-100 transition-all hover:bg-red-50 hover:scale-105 active:scale-95"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </Modal>
    );
}
