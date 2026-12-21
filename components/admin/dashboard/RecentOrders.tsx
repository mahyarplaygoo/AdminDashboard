"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const orders = [
    {
        id: "#ORD-1024",
        customer: {
            fa: "علی محمدی",
            en: "Ali Mohammadi",
        },
        product: {
            fa: "اشتراک ویژه",
            en: "Premium Subscription",
        },
        amount: 2500000,
        status: "completed",
    },
    {
        id: "#ORD-1023",
        customer: {
            fa: "رضا احمدی",
            en: "Reza Ahmadi",
        },
        product: {
            fa: "پلن حرفه‌ای",
            en: "Professional Plan",
        },
        amount: 1800000,
        status: "pending",
    },
    {
        id: "#ORD-1022",
        customer: {
            fa: "محمد رضایی",
            en: "Mohammad Rezaei",
        },
        product: {
            fa: "اشتراک پایه",
            en: "Basic Subscription",
        },
        amount: 850000,
        status: "cancelled",
    },
    {
        id: "#ORD-1021",
        customer: {
            fa: "سینا کریمی",
            en: "Sina Karimi",
        },
        product: {
            fa: "پلن سازمانی",
            en: "Enterprise Plan",
        },
        amount: 4200000,
        status: "completed",
    },
];

const statusStyles: Record<string, string> = {
    completed: "bg-emerald-500/10 text-emerald-500",
    pending: "bg-orange-500/10 text-orange-500",
    cancelled: "bg-red-500/10 text-red-500",
};

export default function RecentOrders() {
    const { language, direction } = useI18n();

    const isRTL = direction === "rtl";
    const isPersian = language === "fa";

    const formatAmount = (amount: number) => {
        return new Intl.NumberFormat(
            isPersian ? "fa-IR" : "en-US"
        ).format(amount);
    };

    const statusLabels = {
        completed: isPersian ? "تکمیل شده" : "Completed",
        pending: isPersian ? "در انتظار" : "Pending",
        cancelled: isPersian ? "لغو شده" : "Cancelled",
    };

    const columns = isPersian
        ? ["شناسه", "مشتری", "محصول", "مبلغ", "وضعیت"]
        : ["Order ID", "Customer", "Product", "Amount", "Status"];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="theme-card overflow-hidden rounded-[26px] transition-all duration-300"
        >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 p-6">
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300"
                        style={{
                            background: "var(--primary-soft)",
                            color: "var(--primary)",
                            borderColor: "var(--border)",
                            boxShadow: "0 0 18px var(--primary-soft)",
                        }}
                    >
                        <ShoppingBag size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold theme-text">
                            {isPersian
                                ? "آخرین سفارشات"
                                : "Recent Orders"}
                        </h3>

                        <p className="mt-1 text-xs theme-text-muted">
                            {isPersian
                                ? "سفارشات ثبت شده اخیر"
                                : "Recently placed orders"}
                        </p>
                    </div>
                </div>

                <button
                    className="group flex shrink-0 items-center gap-2 text-xs font-medium transition-all duration-300"
                    style={{ color: "var(--primary)" }}
                >
                    {isPersian ? "مشاهده همه" : "View All"}

                    <ArrowLeft
                        size={14}
                        className={`transition-transform duration-300 group-hover:-translate-x-1 ${
                            isRTL ? "" : "rotate-180 group-hover:translate-x-1"
                        }`}
                    />
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-start">
                    <thead>
                        <tr className="border-y theme-border bg-[var(--surface-secondary)] text-[11px] theme-text-muted">
                            {columns.map((column) => (
                                <th
                                    key={column}
                                    className="px-6 py-4 text-start font-medium"
                                >
                                    {column}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((order, index) => (
                            <motion.tr
                                key={order.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: index * 0.08,
                                    duration: 0.3,
                                }}
                                className="border-b theme-border text-xs transition-colors duration-300 hover:bg-[var(--surface-hover)]"
                            >
                                <td
                                    dir="ltr"
                                    className="px-6 py-5 text-start font-bold"
                                    style={{ color: "var(--primary)" }}
                                >
                                    {order.id}
                                </td>

                                <td className="whitespace-nowrap px-6 py-5 theme-text">
                                    {order.customer[language]}
                                </td>

                                <td className="whitespace-nowrap px-6 py-5 theme-text-secondary">
                                    {order.product[language]}
                                </td>

                                <td className="whitespace-nowrap px-6 py-5 font-bold theme-text">
                                    {formatAmount(order.amount)}{" "}
                                    <span className="text-[10px] font-normal theme-text-muted">
                                        {isPersian ? "تومان" : "Toman"}
                                    </span>
                                </td>

                                <td className="px-6 py-5">
                                    <span
                                        className={`whitespace-nowrap rounded-lg px-3 py-2 text-[10px] font-bold ${statusStyles[order.status]}`}
                                    >
                                        {statusLabels[order.status as keyof typeof statusLabels]}
                                    </span>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}