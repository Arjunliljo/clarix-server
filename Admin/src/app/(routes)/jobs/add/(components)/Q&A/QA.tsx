import { FormField } from "@/src/components/ui/FormField";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";

export default function QA() {
    return (
        <div className="space-y-6">
            <FormField label="Questions & answers for this job" name="faq1">
                <div className="space-y-4">
                    <Input placeholder="Write FAQs" />
                    <Textarea placeholder="Answer....." rows={4} />
                </div>
            </FormField>

            <FormField label="Questions & answers for this job" name="faq2">
                <div className="space-y-4">
                    <Input placeholder="Write FAQs" />
                    <Textarea placeholder="Answer....." rows={4} />
                </div>
            </FormField>

            <FormField label="Questions & answers for this job" name="faq3">
                <div className="space-y-4">
                    <Input placeholder="Write FAQs" />
                    <Textarea placeholder="Answer....." rows={4} />
                </div>
            </FormField>
        </div>
    )
}