import type { LucideIcon } from "lucide-react";

interface SessionCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    active: boolean;
    isPersian: boolean;
}

export default function SessionCard({
    icon: Icon,
    title,
    description,
    active,
    isPersian,
}: SessionCardProps) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-2xl border theme-border theme-surface-secondary p-4 transition-colors duration-300">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl theme-surface theme-text-secondary">
                    <Icon size={19} />
                </div>

                <div className="min-w-0">
                    <p className="text-sm font-bold theme-text">
                        {title}
                    </p>

                    <p className="mt-1 text-xs theme-text-muted">
                        {description}
                    </p>
                </div>
            </div>

            {active ? (
                <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-500">
                    {isPersian ? "فعال" : "Active"}
                </span>
            ) : (
                <span className="shrink-0 rounded-lg bg-gray-500/10 px-2 py-1 text-[10px] text-gray-500">
                    {isPersian ? "نمونه" : "Sample"}
                </span>
            )}
        </div>
    );
}