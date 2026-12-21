"use client";

import { CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ThemeCardProps {
    title: string;
    icon: LucideIcon;
    active: boolean;
    onClick: () => void;
}

export default function ThemeCard({
    title,
    icon: Icon,
    active,
    onClick,
}: ThemeCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`rounded-2xl border p-5 text-start transition-all duration-300 ${
                active
                    ? "border-indigo-500/50 bg-indigo-500/10"
                    : "theme-border theme-surface-secondary hover:border-indigo-500/30"
            }`}
        >
            <div
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    active
                        ? "bg-indigo-500 text-white"
                        : "theme-surface theme-text-secondary"
                }`}
            >
                <Icon size={20} />
            </div>

            <div className="flex items-center justify-between">
                <span className="text-sm font-bold theme-text">
                    {title}
                </span>

                {active && (
                    <CheckCircle2
                        size={17}
                        className="text-indigo-500"
                    />
                )}
            </div>
        </button>
    );
}