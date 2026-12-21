"use client";

import { motion } from "framer-motion";
import {
    Package,
    PackageCheck,
    PackageX,
    Wallet,
    TrendingUp,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { ProductStatsData } from "@/types/product";

interface ProductsStatsProps {
    stats: ProductStatsData;
}

export default function ProductsStats({ stats }: ProductsStatsProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const cards = [
        {
            title: isPersian ? "کل محصولات" : "Total Products",
            value: stats.total,
            icon: Package,
            color: "primary",
            description: isPersian
                ? "تمام محصولات فروشگاه"
                : "All store products",
        },
        {
            title: isPersian ? "محصولات فعال" : "Active Products",
            value: stats.active,
            icon: PackageCheck,
            color: "emerald",
            description: isPersian
                ? "محصولات قابل فروش"
                : "Products available for sale",
        },
        {
            title: isPersian ? "ناموجود" : "Out of Stock",
            value: stats.outOfStock,
            icon: PackageX,
            color: "rose",
            description: isPersian
                ? "نیازمند تأمین موجودی"
                : "Restocking required",
        },
        {
            title: isPersian ? "ارزش موجودی" : "Inventory Value",
            value: `${formatNumber(stats.totalValue)} ${isPersian ? "تومان" : "Toman"}`,
            icon: Wallet,
            color: "amber",
            description: isPersian
                ? "ارزش کل موجودی انبار"
                : "Total warehouse inventory value",
        },
    ];

    const semanticStyles: Record<string, string> = {
        emerald: "text-emerald-500 group-hover:border-emerald-500/30",
        rose: "text-rose-500 group-hover:border-rose-500/30",
        amber: "text-amber-500 group-hover:border-amber-500/30",
    };

    const semanticIconBackgrounds: Record<string, string> = {
        emerald: "bg-emerald-500/10",
        rose: "bg-rose-500/10",
        amber: "bg-amber-500/10",
    };

    const semanticGlowColors: Record<string, string> = {
        emerald: "#10b981",
        rose: "#f43f5e",
        amber: "#f59e0b",
    };

    return (
        <div
            dir={direction}
            className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {cards.map((card, index) => {
                const Icon = card.icon;
                const isPrimary = card.color === "primary";

                return (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className={`group relative overflow-hidden rounded-2xl border theme-border theme-card p-5 transition-all duration-300 ${
                            isPrimary
                                ? "hover:border-[var(--primary)]"
                                : semanticStyles[card.color]
                        }`}
                    >
                        {/* Background Glow */}
                        <div
                            className="absolute -left-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-all"
                            style={{
                                background: isPrimary
                                    ? "var(--primary)"
                                    : semanticGlowColors[card.color],
                                opacity: 0.05,
                            }}
                        />

                        {/* Card Content */}
                        <div className="relative flex items-start justify-between">
                            <div>
                                <p className="mb-3 text-sm theme-text-secondary">
                                    {card.title}
                                </p>

                                <h3 className="text-2xl font-bold theme-text">
                                    {typeof card.value === "number"
                                        ? formatNumber(card.value)
                                        : card.value}
                                </h3>
                            </div>

                            {/* Icon */}
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                    isPrimary
                                        ? "border border-[var(--primary)]/20 bg-[var(--primary-soft)] text-[var(--primary)]"
                                        : semanticIconBackgrounds[card.color]
                                }`}
                            >
                                <Icon size={23} />
                            </div>
                        </div>

                        {/* Description */}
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