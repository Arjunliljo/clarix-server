import { Input } from "@/src/components/ui/input";

type AnnualFeeFieldProps = {
    id: string;
    name: string;
    placeholder: string;
};

export default function AnnualFeeField({ id, name, placeholder }: AnnualFeeFieldProps) {
    return (
        <div className="w-1/2">
            <Input
                id={id}
                name={name}
                type="number"
                placeholder={placeholder}
                className="h-10 rounded-lg border border-black/10 bg-white/70 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
        </div>
    );
}
