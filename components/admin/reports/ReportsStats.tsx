"use client";

import { motion } from "framer-motion";
import {
    Wallet,
    ShoppingBag,
    Users,
    TrendingUp,
    TrendingDown,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function ReportsStats() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const stats = [
        {
            title: isPersian ? "مجموع درآمد" : "Total Revenue",
            value: 128500000,
            unit: isPersian ? "تومان" : "Toman",
            change: "+18.5%",
            positive: true,
            icon: Wallet,
            color: "primary",
        },
        {
            title: isPersian ? "تعداد سفارشات" : "Total Orders",
            value: 1284,
            unit: isPersian ? "سفارش" : "Orders",
            change: "+12.3%",
            positive: true,
            icon: ShoppingBag,
            color: "primary",
        },
        {
            title: isPersian ? "کاربران جدید" : "New Users",
            value: 386,
            unit: isPersian ? "کاربر" : "Users",
            change: "+8.2%",
            positive: true,
            icon: Users,
            color: "primary",
        },
        {
            title: isPersian ? "میانگین ارزش سفارش" : "Average Order Value",
            value: 2450000,
            unit: isPersian ? "تومان" : "Toman",
            change: "-2.4%",
            positive: false,
            icon: TrendingUp,
            color: "orange",
        },
    ];

    return (
        <div
            dir={direction}
            className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                const isPrimary = stat.color === "primary";

                return (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ y: -5 }}
                        className="group theme-card relative overflow-hidden rounded-2xl p-5 transition-all hover:border-[var(--primary)]"
                    >
                        <div
                            className="absolute -left-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-all"
                            style={{
                                backgroundColor: isPrimary
                                    ? "var(--primary-soft)"
                                    : "rgb(249 115 22 / 5%)",
                            }}
                        />

                        <div className="relative mb-6 flex items-center justify-between">
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                    isPrimary
                                        ? "border border-[var(--primary)]/20 bg-[var(--primary-soft)] text-[var(--primary)]"
                                        : "bg-orange-500/10 text-orange-500"
                                }`}
                            >
                                <Icon size={23} />
                            </div>

                            <div
                                className={`flex items-center gap-1 text-xs font-semibold ${
                                    stat.positive
                                        ? "text-emerald-500"
                                        : "text-rose-500"
                                }`}
                            >
                                {stat.positive ? (
                                    <TrendingUp size={15} />
                                ) : (
                                    <TrendingDown size={15} />
                                )}

                                <span dir="ltr">
                                    {isPersian
                                        ? stat.change.replace("-", "−")
                                        : stat.change}
                                </span>
                            </div>
                        </div>

                        <div className="relative">
                            <p className="mb-2 text-sm theme-text-secondary">
                                {stat.title}
                            </p>

                            <div className="flex items-baseline gap-2">
                                <h3 className="text-xl font-bold theme-text md:text-2xl">
                                    {formatNumber(stat.value)}
                                </h3>

                                <span className="text-xs theme-text-muted">
                                    {stat.unit}
                                </span>
                            </div>
                        </div>

                        <div
                            className={`absolute bottom-5 theme-text-muted transition-colors ${
                                isPersian ? "left-5" : "right-5"
                            }`}
                            style={{
                                color: undefined,
                            }}
                        >
                            <ArrowUpLeft
                                size={18}
                                className={`transition-colors ${
                                    isPrimary
                                        ? "group-hover:text-[var(--primary)]"
                                        : "group-hover:text-orange-500"
                                } ${isPersian ? "" : "rotate-180"}`}
                            />
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}