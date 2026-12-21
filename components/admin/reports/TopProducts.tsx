"use client";

import { motion } from "framer-motion";
import { Flame, TrendingUp } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function TopProducts() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const products = [
        {
            id: 1,
            name: isPersian ? "اشتراک پرمیوم" : "Premium Subscription",
            category: isPersian ? "اشتراک دیجیتال" : "Digital Subscription",
            sales: 420,
            revenue: 84000000,
            percent: 92,
            color: "bg-indigo-500",
        },
        {
            id: 2,
            name: isPersian ? "لایسنس نرم‌افزار" : "Software License",
            category: isPersian ? "نرم‌افزار" : "Software",
            sales: 310,
            revenue: 62000000,
            percent: 78,
            color: "bg-cyan-500",
        },
        {
            id: 3,
            name: isPersian ? "اکانت گیمینگ" : "Gaming Account",
            category: isPersian ? "بازی" : "Gaming",
            sales: 245,
            revenue: 49000000,
            percent: 65,
            color: "bg-purple-500",
        },
        {
            id: 4,
            name: isPersian ? "اشتراک هوش مصنوعی" : "AI Subscription",
            category: isPersian ? "هوش مصنوعی" : "Artificial Intelligence",
            sales: 190,
            revenue: 38000000,
            percent: 48,
            color: "bg-emerald-500",
        },
    ];

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    return (
        <motion.section
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="theme-card rounded-3xl p-5 lg:p-6"
        >
            <div className="mb-7 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                        <Flame size={21} />
                    </div>

                    <div>
                        <h3 className="font-bold theme-text">
                            {isPersian ? "محصولات پرفروش" : "Top Products"}
                        </h3>

                        <p className="mt-1 text-xs theme-text-muted">
                            {isPersian
                                ? "محبوب‌ترین محصولات فروشگاه"
                                : "Most popular products in the store"}
                        </p>
                    </div>
                </div>

                <TrendingUp className="text-emerald-500" size={20} />
            </div>

            <div className="space-y-6">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, x: isPersian ? 15 : -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <div>
                                <h4 className="text-sm font-bold theme-text">
                                    {product.name}
                                </h4>

                                <p className="mt-1 text-xs theme-text-muted">
                                    {product.category}
                                </p>
                            </div>

                            <div
                                className={
                                    isPersian ? "text-left" : "text-right"
                                }
                            >
                                <p className="text-sm font-bold theme-text">
                                    {formatNumber(product.sales)}
                                </p>

                                <p className="mt-1 text-[11px] theme-text-muted">
                                    {isPersian ? "فروش" : "Sales"}
                                </p>
                            </div>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-hover)]">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${product.percent}%` }}
                                transition={{
                                    duration: 1,
                                    delay: index * 0.15,
                                }}
                                className={`h-full rounded-full ${product.color}`}
                            />
                        </div>

                        <div className="mt-2 text-xs theme-text-secondary">
                            {isPersian ? "درآمد:" : "Revenue:"}{" "}
                            {formatNumber(product.revenue)}{" "}
                            {isPersian ? "تومان" : "Toman"}
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}