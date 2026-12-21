"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    description: string;
    icon: LucideIcon;
    children: React.ReactNode;
}

export default function SettingsSection({
    title,
    description,
    icon: Icon,
    children,
}: Props) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="theme-card overflow-hidden rounded-2xl transition-colors duration-300"
        >
            <div className="flex items-center gap-4 border-b theme-border p-5 sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                    <Icon size={23} />
                </div>

                <div>
                    <h2 className="text-base font-bold theme-text">
                        {title}
                    </h2>

                    <p className="mt-1 text-xs leading-6 theme-text-secondary">
                        {description}
                    </p>
                </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
                {children}
            </div>
        </motion.section>
    );
}