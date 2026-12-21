"use client";

import { motion } from "framer-motion";
import {
    Activity,
    ShoppingCart,
    Users,
    Wallet,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function ReportsSummary() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const summaries = [
        {
            title: isPersian ? "مجموع درآمد" : "Total Revenue",
            value: 284500000,
            suffix: isPersian ? "تومان" : "Toman",
            growth: "+18.5%",
            icon: Wallet,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
            progress: "emerald",
        },
        {
            title: isPersian ? "تعداد سفارشات" : "Total Orders",
            value: 3650,
            suffix: isPersian ? "سفارش" : "Orders",
            growth: "+12.8%",
            icon: ShoppingCart,
            color: "text-[var(--primary)]",
            bg: "bg-[var(--primary-soft)]",
            progress: "primary",
        },
        {
            title: isPersian ? "کاربران جدید" : "New Users",
            value: 1280,
            suffix: isPersian ? "کاربر" : "Users",
            growth: "+24.2%",
            icon: Users,
            color: "text-[var(--primary)]",
            bg: "bg-[var(--primary-soft)]",
            progress: "primary",
        },
        {
            title: isPersian ? "نرخ تبدیل" : "Conversion Rate",
            value: 68.4,
            suffix: isPersian ? "درصد" : "%",
            growth: "+5.2%",
            icon: Activity,
            color: "text-[var(--primary)]",
            bg: "bg-[var(--primary-soft)]",
            progress: "primary",
        },
    ];

    return (
        <div
            dir={direction}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {summaries.map((item, index) => {
                const Icon = item.icon;
                const isPrimary = item.progress === "primary";

                return (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="group theme-card rounded-3xl p-5 transition-colors hover:border-[var(--primary)]"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg} ${item.color}`}
                            >
                                <Icon size={22} />
                            </div>

                            <div className="flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-500">
                                <ArrowUpLeft
                                    size={13}
                                    className={isPersian ? "" : "rotate-180"}
                                />

                                <span dir="ltr">{item.growth}</span>
                            </div>
                        </div>

                        <p className="text-sm theme-text-secondary">
                            {item.title}
                        </p>

                        <div className="mt-3 flex items-baseline gap-2">
                            <h3 className="text-2xl font-black theme-text">
                                {formatNumber(item.value)}
                            </h3>

                            <span className="text-xs theme-text-muted">
                                {item.suffix}
                            </span>
                        </div>

                        <div className="mt-5 h-1 overflow-hidden rounded-full bg-[var(--surface-hover)]">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${65 + index * 8}%` }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className={`h-full rounded-full ${
                                    isPrimary
                                        ? "bg-[var(--primary)]"
                                        : "bg-emerald-500"
                                }`}
                            />
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}