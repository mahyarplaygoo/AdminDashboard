"use client";

import { motion } from "framer-motion";

import {
    Users,
    ShoppingCart,
    Wallet,
    Package,
    TrendingUp,
    TrendingDown,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

const stats = [
    {
        title: {
            fa: "کل کاربران",
            en: "Total Users",
        },
        value: 12450,
        change: 12.8,
        positive: true,
        description: {
            fa: "نسبت به ماه گذشته",
            en: "Compared to last month",
        },
        icon: Users,
    },
    {
        title: {
            fa: "کل سفارشات",
            en: "Total Orders",
        },
        value: 2840,
        change: 8.2,
        positive: true,
        description: {
            fa: "نسبت به ماه گذشته",
            en: "Compared to last month",
        },
        icon: ShoppingCart,
    },
    {
        title: {
            fa: "درآمد کل",
            en: "Total Revenue",
        },
        value: 85.6,
        change: 18.4,
        positive: true,
        description: {
            fa: "نسبت به ماه گذشته",
            en: "Compared to last month",
        },
        icon: Wallet,
        isRevenue: true,
    },
    {
        title: {
            fa: "محصولات",
            en: "Products",
        },
        value: 156,
        change: -2.3,
        positive: false,
        description: {
            fa: "نسبت به ماه گذشته",
            en: "Compared to last month",
        },
        icon: Package,
    },
];

export default function StatsCards() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";
    const isRTL = direction === "rtl";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US", {
            maximumFractionDigits: 1,
        }).format(value);

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
            {stats.map((item, index) => {
                const Icon = item.icon;
                const Trend = item.positive ? TrendingUp : TrendingDown;

                const value = item.isRevenue
                    ? `${formatNumber(item.value)} ${isPersian ? "میلیون" : "M"}`
                    : formatNumber(item.value);

                return (
                    <motion.div
                        key={item.title.en}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: index * 0.1,
                            duration: 0.4,
                        }}
                        whileHover={{ y: -6 }}
                        className="group relative overflow-hidden rounded-[24px] border theme-border theme-card p-6 transition-all duration-300 hover:border-[var(--primary)] hover:shadow-[0_8px_35px_var(--primary-soft)]"
                    >
                        {/* Background Glow */}
                        <div
                            className="pointer-events-none absolute -left-12 -top-12 h-36 w-36 rounded-full blur-3xl opacity-40 transition-all duration-500 group-hover:opacity-100"
                            style={{
                                background: "var(--primary)",
                            }}
                        />

                        <div
                            className="pointer-events-none absolute -bottom-16 -right-12 h-32 w-32 rounded-full blur-3xl opacity-20 transition-all duration-500 group-hover:opacity-50"
                            style={{
                                background: "var(--secondary)",
                            }}
                        />

                        {/* Main Content */}
                        <div className="relative flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-sm font-medium theme-text-secondary">
                                    {item.title[language]}
                                </p>

                                <h3
                                    className="mt-4 text-2xl font-black tracking-tight theme-text"
                                    dir="auto"
                                >
                                    {value}
                                </h3>
                            </div>

                            {/* Icon */}
                            <div
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_22px_var(--primary-soft)]"
                                style={{
                                    background: "var(--primary-soft)",
                                    color: "var(--primary)",
                                    borderColor: "var(--border)",
                                }}
                            >
                                <Icon size={23} />
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="relative mt-6 flex items-center justify-between gap-2 border-t theme-border pt-4">
                            <div
                                className={`flex shrink-0 items-center gap-1 text-xs font-bold ${
                                    item.positive
                                        ? "text-emerald-500"
                                        : "text-red-500"
                                }`}
                                dir="ltr"
                            >
                                <Trend size={15} />
                                {formatNumber(Math.abs(item.change))}%
                            </div>

                            <span className="text-[11px] theme-text-muted">
                                {item.description[language]}
                            </span>

                            <ArrowUpLeft
                                size={15}
                                className={`absolute ${
                                    isRTL ? "left-0" : "right-0 rotate-90"
                                } text-[var(--text-muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1`}
                                style={{
                                    color: "var(--primary)",
                                }}
                            />
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}