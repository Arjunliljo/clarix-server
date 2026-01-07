import { Modal } from "@/src/components/ui/Modal";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/lib/utils";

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
                />
                <textarea
                    placeholder="Answer...."
                    className="w-full min-h-[120px] p-4 rounded-lg border border-black/10 bg-white/70 text-sm placeholder:text-gray-400 text-gray-600 focus:outline-none focus:ring-0 transition-all resize-none"
                />
                <div className="flex justify-end pt-2">
                    <Button
                        onClick={onClose}
                    >
                        Save
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
