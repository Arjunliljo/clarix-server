import { Input } from "@/src/components/ui/input";

type TimelineFieldProps = {
    id: string;
    name: string;
    placeholder: string;
};

export default function TimelineField({ id, name, placeholder }: TimelineFieldProps) {
    return (
        <div className="w-1/2">
            <Input
                id={id}
                name={name}
                type="text"
                placeholder={placeholder}
                className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
        </div>
    );
}
