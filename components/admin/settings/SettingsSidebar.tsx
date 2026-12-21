"use client";

import { motion } from "framer-motion";

import {
    Settings,
    User,
    Bell,
    ShieldCheck,
    Palette,
    ChevronLeft,
    Shield,
    RotateCcw,
} from "lucide-react";

import type { Tab } from "@/types/settings";

interface Props {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    isPersian: boolean;
    text: Record<string, any>;
    onReset: () => void;
}

const tabs = [
    { id: "general", icon: Settings },
    { id: "profile", icon: User },
    { id: "notifications", icon: Bell },
    { id: "security", icon: ShieldCheck },
    { id: "appearance", icon: Palette },
] as const;

export default function SettingsSidebar({
    activeTab,
    setActiveTab,
    isPersian,
    text,
    onReset,
}: Props) {
    return (
        <motion.aside
            initial={{ opacity: 0, x: isPersian ? 15 : -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-fit rounded-3xl border theme-border theme-card p-3 transition-colors duration-300"
        >
            <div className="px-3 py-4">
                <p className="text-xs font-bold theme-text-muted">
                    {text.systemSettings}
                </p>
            </div>

            <div className="space-y-1">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm transition-all ${
                                active
                                    ? "bg-indigo-500/10 text-indigo-500"
                                    : "theme-text-secondary hover:theme-surface-secondary hover:opacity-80"
                            }`}
                        >
                            {active && (
                                <motion.div
                                    layoutId="settings-active"
                                    className={`absolute top-2 h-8 w-1 rounded-full bg-indigo-500 ${
                                        isPersian ? "right-0" : "left-0"
                                    }`}
                                />
                            )}

                            <Icon size={19} />

                            <span className="flex-1 text-start">
                                {text.tabs[tab.id]}
                            </span>

                            {active && (
                                <ChevronLeft
                                    size={16}
                                    className={!isPersian ? "rotate-180" : ""}
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 border-t theme-border pt-5">
                <div className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.05] p-4">
                    <div className="mb-3 flex items-center gap-2 text-indigo-500">
                        <Shield size={18} />
                        <span className="text-xs font-bold">
                            {text.systemStatus}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

                        <span className="text-xs theme-text-secondary">
                            {text.systemActive}
                        </span>
                    </div>
                </div>

                <button
                    onClick={onReset}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs theme-text-muted transition hover:bg-red-500/10 hover:text-red-500"
                >
                    <RotateCcw size={15} />
                    {text.reset}
                </button>
            </div>
        </motion.aside>
    );
}