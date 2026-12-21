"use client";

import { motion } from "framer-motion";

import {
    ShoppingBag,
    Clock3,
    CheckCircle2,
    Wallet,
    TrendingUp,
} from "lucide-react";

import type { OrderStatsData } from "@/types/order";
import { useI18n } from "@/i18n/I18nProvider";

interface OrdersStatsProps {
    stats: OrderStatsData;
}

export default function OrdersStats({ stats }: OrdersStatsProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const cards = [
        {
            id: "total",
            title: isPersian ? "کل سفارشات" : "Total Orders",
            value: formatNumber(stats.total),
            description: isPersian
                ? "مجموع سفارش‌های ثبت‌شده"
                : "Total registered orders",
            icon: ShoppingBag,
            color: "primary",
        },
        {
            id: "pending",
            title: isPersian ? "در انتظار بررسی" : "Pending Orders",
            value: formatNumber(stats.pending),
            description: isPersian
                ? "سفارش‌های نیازمند رسیدگی"
                : "Orders waiting for review",
            icon: Clock3,
            color: "amber",
        },
        {
            id: "completed",
            title: isPersian ? "تکمیل‌شده" : "Completed Orders",
            value: formatNumber(stats.completed),
            description: isPersian
                ? "سفارش‌های تحویل‌شده"
                : "Successfully delivered orders",
            icon: CheckCircle2,
            color: "emerald",
        },
        {
            id: "revenue",
            title: isPersian ? "درآمد کل" : "Total Revenue",
            value: `${formatNumber(stats.revenue)} ${isPersian ? "تومان" : "Toman"}`,
            description: isPersian
                ? "مجموع سفارش‌های پرداخت‌شده"
                : "Total revenue from paid orders",
            icon: Wallet,
            color: "cyan",
        },
    ];

    const styles: Record<string, string> = {
        primary: "text-[var(--primary)] group-hover:border-[var(--primary)]/30",
        amber: "text-amber-500 group-hover:border-amber-500/30",
        emerald: "text-emerald-500 group-hover:border-emerald-500/30",
        cyan: "text-cyan-500 group-hover:border-cyan-500/30",
    };

    const iconBackgrounds: Record<string, string> = {
        primary: "bg-[var(--primary-soft)]",
        amber: "bg-amber-500/10",
        emerald: "bg-emerald-500/10",
        cyan: "bg-cyan-500/10",
    };

    return (
        <div
            dir={direction}
            className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {cards.map((card, index) => {
                const Icon = card.icon;

                return (
                    <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className={`group relative overflow-hidden rounded-2xl border theme-border theme-card p-5 transition-all duration-300 ${styles[card.color]}`}
                    >
                        <div
                            className="absolute -left-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity group-hover:opacity-100"
                            style={{
                                background: "var(--primary)",
                                opacity: 0.03,
                            }}
                        />

                        <div className="relative flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="mb-3 text-sm theme-text-secondary">
                                    {card.title}
                                </p>

                                <h3 className="text-xl font-bold theme-text sm:text-2xl">
                                    {card.value}
                                </h3>
                            </div>

                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBackgrounds[card.color]}`}
                            >
                                <Icon size={23} />
                            </div>
                        </div>

                        <div className="relative mt-6 flex items-center gap-2 border-t theme-border pt-4">
                            <TrendingUp
                                size={14}
                                className="shrink-0 text-emerald-500"
                            />

                            <span className="text-xs theme-text-muted">
                                {card.description}
                            </span>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}