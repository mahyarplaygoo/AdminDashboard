"use client";

import { motion } from "framer-motion";
import {
    Ticket,
    CircleDot,
    Clock3,
    MessageCircle,
    CheckCircle2,
} from "lucide-react";

import type { SupportStatsData } from "@/types/support";

interface Props {
    stats: SupportStatsData;
    isPersian: boolean;
}

export default function SupportStats({
    stats,
    isPersian,
}: Props) {
    const cards = [
        {
            title: isPersian ? "کل تیکت‌ها" : "Total Tickets",
            value: stats.total,
            icon: Ticket,
            color: "indigo",
            description: isPersian ? "تمام درخواست‌ها" : "All requests",
        },
        {
            title: isPersian ? "تیکت‌های باز" : "Open Tickets",
            value: stats.open,
            icon: CircleDot,
            color: "rose",
            description: isPersian ? "نیازمند بررسی" : "Need attention",
        },
        {
            title: isPersian ? "در حال بررسی" : "In Progress",
            value: stats.inProgress,
            icon: Clock3,
            color: "amber",
            description: isPersian ? "در حال پیگیری" : "Being handled",
        },
        {
            title: isPersian ? "منتظر پاسخ" : "Waiting",
            value: stats.waiting,
            icon: MessageCircle,
            color: "cyan",
            description: isPersian ? "منتظر پاسخ کاربر" : "Waiting for user",
        },
        {
            title: isPersian ? "بسته‌شده" : "Closed",
            value: stats.closed,
            icon: CheckCircle2,
            color: "emerald",
            description: isPersian ? "درخواست‌های تکمیل‌شده" : "Resolved requests",
        },
    ];

    const colorStyles: Record<string, string> = {
        indigo: "bg-indigo-500/10 text-indigo-500",
        rose: "bg-rose-500/10 text-rose-500",
        amber: "bg-amber-500/10 text-amber-500",
        cyan: "bg-cyan-500/10 text-cyan-500",
        emerald: "bg-emerald-500/10 text-emerald-500",
    };

    return (
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className="theme-card group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/30"
                    >
                        <div className="flex items-center justify-between">
                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorStyles[card.color]}`}
                            >
                                <Icon size={21} />
                            </div>

                            <span className="text-xs theme-text-muted">
                                #{index + 1}
                            </span>
                        </div>

                        <div className="mt-5">
                            <p className="text-sm theme-text-secondary">
                                {card.title}
                            </p>

                            <h3 className="mt-2 text-3xl font-black theme-text">
                                {new Intl.NumberFormat(
                                    isPersian ? "fa-IR" : "en-US"
                                ).format(card.value)}
                            </h3>

                            <p className="mt-2 text-xs theme-text-muted">
                                {card.description}
                            </p>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}