"use client";

import { motion } from "framer-motion";

import {
    UserPlus,
    ShoppingCart,
    CreditCard,
    Package,
    Activity,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

const activities = [
    {
        title: {
            fa: "ثبت‌نام کاربر جدید",
            en: "New User Registration",
        },
        description: {
            fa: "علی محمدی به مجموعه پیوست.",
            en: "Ali Mohammadi joined the platform.",
        },
        time: {
            fa: "۲ دقیقه پیش",
            en: "2 minutes ago",
        },
        icon: UserPlus,
    },
    {
        title: {
            fa: "ثبت سفارش جدید",
            en: "New Order",
        },
        description: {
            fa: "یک سفارش جدید ثبت شده است.",
            en: "A new order has been placed.",
        },
        time: {
            fa: "۱۵ دقیقه پیش",
            en: "15 minutes ago",
        },
        icon: ShoppingCart,
    },
    {
        title: {
            fa: "پرداخت موفق",
            en: "Successful Payment",
        },
        description: {
            fa: "پرداخت سفارش با موفقیت انجام شد.",
            en: "The order payment was completed successfully.",
        },
        time: {
            fa: "۳۰ دقیقه پیش",
            en: "30 minutes ago",
        },
        icon: CreditCard,
    },
    {
        title: {
            fa: "محصول جدید",
            en: "New Product",
        },
        description: {
            fa: "محصول جدیدی به فروشگاه اضافه شد.",
            en: "A new product has been added to the store.",
        },
        time: {
            fa: "۱ ساعت پیش",
            en: "1 hour ago",
        },
        icon: Package,
    },
];

export default function ActivityFeed() {
    const { language, direction } = useI18n();

    const isRTL = direction === "rtl";
    const isPersian = language === "fa";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="theme-card rounded-[26px] p-6 transition-all duration-300"
        >
            {/* Header */}
            <div className="flex items-center gap-3">
                <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300"
                    style={{
                        background: "var(--primary-soft)",
                        color: "var(--primary)",
                        borderColor: "var(--border)",
                        boxShadow: "0 0 18px var(--primary-soft)",
                    }}
                >
                    <Activity size={20} />
                </div>

                <div>
                    <h3 className="text-sm font-bold theme-text">
                        {isPersian
                            ? "فعالیت‌های اخیر"
                            : "Recent Activity"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "آخرین رویدادهای سیستم"
                            : "Latest system events"}
                    </p>
                </div>
            </div>

            {/* Activities */}
            <div className="mt-7 space-y-6">
                {activities.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                x: isRTL ? 12 : -12,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                duration: 0.35,
                                delay: index * 0.08,
                            }}
                            className="group relative flex gap-4"
                        >
                            {/* Timeline */}
                            {index !== activities.length - 1 && (
                                <div
                                    className={`absolute top-12 h-9 w-px ${
                                        isRTL ? "right-5" : "left-5"
                                    }`}
                                    style={{
                                        background:
                                            "linear-gradient(to bottom, var(--primary), var(--border))",
                                        opacity: 0.45,
                                    }}
                                />
                            )}

                            {/* Icon */}
                            <div
                                className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_var(--primary-soft)]"
                                style={{
                                    background: "var(--primary-soft)",
                                    color: "var(--primary)",
                                    borderColor: "var(--border)",
                                }}
                            >
                                <Icon size={18} />
                            </div>

                            {/* Content */}
                            <div className="min-w-0 flex-1">
                                <h4 className="text-xs font-bold theme-text transition-colors duration-300 group-hover:text-[var(--primary)]">
                                    {item.title[language]}
                                </h4>

                                <p className="mt-2 text-[11px] leading-5 theme-text-secondary">
                                    {item.description[language]}
                                </p>

                                <span className="mt-2 block text-[10px] theme-text-muted">
                                    {item.time[language]}
                                </span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}