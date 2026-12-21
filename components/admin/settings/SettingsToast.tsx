"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

interface SettingsToastProps {
    message: string;
    direction: "rtl" | "ltr";
}

export default function SettingsToast({
    message,
    direction,
}: SettingsToastProps) {
    const isPersian = direction === "rtl";

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20 }}
                    dir={direction}
                    className={`fixed bottom-6 z-[100] flex max-w-[calc(100vw-3rem)] items-center gap-3 rounded-2xl border theme-border theme-card px-5 py-4 shadow-xl transition-colors duration-300 ${
                        isPersian ? "left-6" : "right-6"
                    }`}
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                        <Check size={19} />
                    </div>

                    <span className="text-sm theme-text">
                        {message}
                    </span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}