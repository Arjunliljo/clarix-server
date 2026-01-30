type AdmissionModeOptionProps = {
    value: string;
    label: string;
    description: string;
    name: string;
    checked?: boolean;
    onChange?: () => void;
    disabled?: boolean;
};

export default function AdmissionModeOption({ value, label, description, name, checked, onChange, disabled = false }: AdmissionModeOptionProps) {
    return (
        <label className={`flex items-center gap-3 p-3 rounded-lg border border-black/10 bg-white/70 transition-colors ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer hover:bg-gray-50'}`}>
            <input
                type="checkbox"
                name={name}
                value={value}
                checked={checked}
                onChange={onChange}
                disabled={disabled}
                className="w-5 h-5 text-emerald-500 rounded border-2 border-gray-300 focus:ring-emerald-500 focus:ring-offset-0 accent-emerald-500"
            />
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-800">{label}:</span>
                <span className="text-sm text-gray-500">{description}</span>
            </div>
        </label>
    );
}