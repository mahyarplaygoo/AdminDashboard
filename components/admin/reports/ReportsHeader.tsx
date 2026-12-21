"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Download,
    CalendarDays,
    ChevronDown,
    Sparkles,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

interface ReportsHeaderProps {
    period: string;
    onPeriodChange: (period: string) => void;
    onExport: () => void;
}

export default function ReportsHeader({
    period,
    onPeriodChange,
    onExport,
}: ReportsHeaderProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const periods = [
        {
            label: isPersian ? "۷ روز اخیر" : "Last 7 Days",
            value: "week",
        },
        {
            label: isPersian ? "۳۰ روز اخیر" : "Last 30 Days",
            value: "month",
        },
        {
            label: isPersian ? "۹۰ روز اخیر" : "Last 90 Days",
            value: "quarter",
        },
        {
            label: isPersian ? "امسال" : "This Year",
            value: "year",
        },
    ];

    return (
        <motion.div
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
        >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                    <div className="mb-3 flex items-center gap-2 text-[var(--primary)]">
                        <BarChart3 size={18} />

                        <span className="text-sm font-medium">
                            {isPersian
                                ? "تحلیل و بررسی عملکرد"
                                : "Performance Analytics"}
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold theme-text md:text-3xl">
                        {isPersian ? "گزارشات و آمار" : "Reports & Analytics"}
                    </h1>

                    <p className="mt-2 text-sm theme-text-muted">
                        {isPersian
                            ? "عملکرد فروشگاه خود را با جزئیات بررسی کنید."
                            : "Analyze your store performance in detail."}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <CalendarDays
                            size={17}
                            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                                isPersian ? "right-3" : "left-3"
                            }`}
                        />

                        <select
                            value={period}
                            onChange={(e) => onPeriodChange(e.target.value)}
                            className={`theme-input theme-border theme-text cursor-pointer appearance-none rounded-xl border py-3 text-sm outline-none transition-all focus:border-[var(--primary)] ${
                                isPersian
                                    ? "pr-10 pl-10"
                                    : "pl-10 pr-10"
                            }`}
                        >
                            {periods.map((item) => (
                                <option
                                    key={item.value}
                                    value={item.value}
                                    className="theme-option"
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>

                        <ChevronDown
                            size={15}
                            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                                isPersian ? "left-3" : "right-3"
                            }`}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={onExport}
                        className="theme-primary-button flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg transition-all"
                        style={{
                            boxShadow: "0 8px 24px var(--primary-soft)",
                        }}
                    >
                        <Download size={17} />

                        {isPersian ? "خروجی گزارش" : "Export Report"}
                    </button>
                </div>
            </div>

            <div
                className="mt-7 flex items-center gap-3 rounded-2xl border p-4"
                style={{
                    borderColor: "var(--primary-soft)",
                    background: `linear-gradient(to left, var(--primary-soft), transparent)`,
                }}
            >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Sparkles size={20} />
                </div>

                <div>
                    <p className="text-sm font-medium theme-text">
                        {isPersian
                            ? "نمای کلی عملکرد فروشگاه"
                            : "Store Performance Overview"}
                    </p>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "اطلاعات زیر بر اساس بازه زمانی انتخاب‌شده نمایش داده می‌شوند."
                            : "The data below is displayed based on the selected time period."}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}