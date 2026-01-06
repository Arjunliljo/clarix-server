import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/input";

interface FaqModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    editMode: boolean;
    selectedQuestion: string;
}

export default function FaqModal({ isOpen, onClose, title, editMode, selectedQuestion }: FaqModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
        >
            <div className="space-y-4">
                <Input
                    placeholder="Write FAQs"
                    defaultValue={editMode ? selectedQuestion : ""}
                    className="h-11 rounded-xl border border-black/10 bg-white/70 placeholder:text-gray-300 text-gray-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <textarea
                    placeholder="Answer...."
                    className="w-full min-h-[120px] p-4 rounded-xl border border-black/10 bg-white/70 text-sm placeholder:text-gray-300 text-gray-600 focus:outline-none focus:ring-0 transition-all resize-none"
                />
                <div className="flex justify-end pt-2">
                    <button
                        onClick={onClose}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm"
                    >
                        Save
                    </button>
                </div>
            </div>
        </Modal>
    );
}
