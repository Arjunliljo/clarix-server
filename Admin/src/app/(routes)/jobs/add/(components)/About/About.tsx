import { FormField } from "@/src/components/ui/FormField";
import { Textarea } from "@/src/components/ui/textarea";

export default function About() {
    return (
        <div className="space-y-6">
            <FormField label="About Job" name="aboutJob">
                <Textarea
                    placeholder="Write a short about"
                    rows={6}
                />
            </FormField>

            <FormField label="About you" name="aboutYou">
                <Textarea
                    placeholder="Enter a specification (press Enter for next point)"
                    rows={6}
                />
            </FormField>

            <FormField label="About the role" name="aboutRole">
                <Textarea
                    placeholder="Enter a specification (press Enter for next point)"
                    rows={6}
                />
            </FormField>
        </div>
    )
}