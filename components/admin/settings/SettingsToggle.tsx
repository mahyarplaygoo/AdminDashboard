"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface SettingsToggleProps {
    icon: LucideIcon;
    title: string;
    description: string;
    value: boolean;
    onChange: (value: boolean) => void;
}

export default function SettingsToggle({
    icon: Icon,
    title,
    description,
    value,
    onChange,
}: SettingsToggleProps) {
    return (
        <div className="flex items-center justify-between gap-4 border-b theme-border pb-5 last:border-0 last:pb-0 transition-colors duration-300">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary">
                    <Icon size={18} />
                </div>

                <div className="min-w-0">
                    <h4 className="text-sm font-medium theme-text">
                        {title}
                    </h4>

                    <p className="mt-1 text-xs leading-5 theme-text-muted">
                        {description}
                    </p>
                </div>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={value}
                onClick={() => onChange(!value)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${
                    value
                        ? "bg-indigo-500"
                        : "bg-gray-300 dark:bg-gray-700"
                }`}
            >
                <motion.span
                    animate={{ x: value ? -20 : 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                    }}
                    className="absolute right-1 top-1 h-5 w-5 rounded-full bg-white shadow-md"
                />
            </button>
        </div>
    );
}