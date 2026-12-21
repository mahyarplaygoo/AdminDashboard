"use client";

import { motion } from "framer-motion";

import {
    ShoppingCart,
    Download,
    RefreshCw,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

interface OrdersHeaderProps {
    onExport: () => void;
    onRefresh: () => void;
}

export default function OrdersHeader({
    onExport,
    onRefresh,
}: OrdersHeaderProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            dir={direction}
            className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
            {/* Title */}
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/20 bg-[var(--primary-soft)]">
                        <ShoppingCart
                            size={19}
                            className="text-[var(--primary)]"
                        />
                    </div>

                    <span className="text-sm font-medium text-[var(--primary)]">
                        {isPersian ? "مدیریت فروشگاه" : "Store Management"}
                    </span>
                </div>

                <h1 className="mb-2 text-2xl font-bold theme-text md:text-3xl">
                    {isPersian ? "مدیریت سفارشات" : "Order Management"}
                </h1>

                <p className="text-sm theme-text-secondary">
                    {isPersian
                        ? "سفارش‌های ثبت‌شده، پرداخت‌ها و وضعیت ارسال را مدیریت کنید."
                        : "Manage orders, payments, and delivery statuses."}
                </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
                <motion.button
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onRefresh}
                    className="flex h-12 items-center gap-2 rounded-xl border theme-border theme-surface-secondary px-4 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                >
                    <RefreshCw size={17} />

                    {isPersian ? "بروزرسانی" : "Refresh"}
                </motion.button>

                <motion.button
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onExport}
                    className="theme-primary-button flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-lg transition"
                    style={{
                        boxShadow: "0 8px 24px var(--primary-soft)",
                    }}
                >
                    <Download size={17} />

                    {isPersian ? "خروجی CSV" : "Export CSV"}

                    <ArrowUpLeft
                        size={16}
                        className={isPersian ? "" : "-rotate-90"}
                    />
                </motion.button>
            </div>
        </motion.div>
    );
}