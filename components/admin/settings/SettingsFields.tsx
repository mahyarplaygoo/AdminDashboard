import type { LucideIcon } from "lucide-react";

interface InputFieldProps {
    label: string;
    icon: LucideIcon;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    ltr?: boolean;
}

interface SelectFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: {
        value: string;
        label: string;
    }[];
}

export function InputField({
    label,
    icon: Icon,
    value,
    onChange,
    type = "text",
    ltr = false,
}: InputFieldProps) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-medium theme-text-secondary">
                {label}
            </label>

            <div className="relative">
                <Icon
                    size={17}
                    className={`absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                        ltr ? "left-4" : "right-4"
                    }`}
                />

                <input
                    dir={ltr ? "ltr" : "auto"}
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={`w-full rounded-xl border theme-border theme-input py-3 text-sm theme-text outline-none transition placeholder:theme-text-muted focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 ${
                        ltr ? "px-4 pl-11" : "pr-11 pl-4"
                    }`}
                />
            </div>
        </div>
    );
}

export function SelectField({
    label,
    value,
    onChange,
    options,
}: SelectFieldProps) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-medium theme-text-secondary">
                {label}
            </label>

            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full cursor-pointer rounded-xl border theme-border theme-input px-4 py-3 text-sm theme-text outline-none transition focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10"
            >
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        className="theme-option"
                    >
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}