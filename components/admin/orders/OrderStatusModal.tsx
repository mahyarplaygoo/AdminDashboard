"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
    X,
    RefreshCw,
    ClipboardCheck,
    CheckCircle2,
    Ban,
} from "lucide-react";

import type { Order, OrderStatus } from "@/types/order";
import { useI18n } from "@/i18n/I18nProvider";

interface OrderStatusModalProps {
    order: Order | null;
    onClose: () => void;
    onSubmit: (id: number, status: OrderStatus) => void;
}

export default function OrderStatusModal({
    order,
    onClose,
    onSubmit,
}: OrderStatusModalProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const [status, setStatus] = useState<OrderStatus>("pending");

    useEffect(() => {
        if (order) setStatus(order.status);
    }, [order]);

    const statuses: {
        value: OrderStatus;
        label: string;
        description: string;
        icon: typeof ClipboardCheck;
    }[] = [
        {
            value: "pending",
            label: isPersian ? "در انتظار بررسی" : "Pending",
            description: isPersian
                ? "سفارش هنوز بررسی نشده است."
                : "This order has not been reviewed yet.",
            icon: RefreshCw,
        },
        {
            value: "processing",
            label: isPersian ? "در حال پردازش" : "Processing",
            description: isPersian
                ? "سفارش در حال آماده‌سازی است."
                : "This order is being prepared.",
            icon: ClipboardCheck,
        },
        {
            value: "completed",
            label: isPersian ? "تکمیل‌شده" : "Completed",
            description: isPersian
                ? "سفارش تکمیل و تحویل شده است."
                : "This order has been completed and delivered.",
            icon: CheckCircle2,
        },
        {
            value: "cancelled",
            label: isPersian ? "لغوشده" : "Cancelled",
            description: isPersian
                ? "سفارش لغو شده است."
                : "This order has been cancelled.",
            icon: Ban,
        },
    ];

    return (
        <AnimatePresence>
            {order && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    dir={direction}
                    className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        className="theme-card w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <div>
                                <h3 className="font-bold theme-text">
                                    {isPersian
                                        ? "تغییر وضعیت سفارش"
                                        : "Change Order Status"}
                                </h3>

                                <p className="mt-1 text-xs theme-text-muted">
                                    {isPersian ? "سفارش" : "Order"}{" "}
                                    <span dir="ltr" className="inline-block">
                                        {order.orderNumber}
                                    </span>
                                </p>
                            </div>

                            <button
                                onClick={onClose}
                                aria-label={isPersian ? "بستن" : "Close"}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Status Options */}
                        <div className="space-y-3 p-5">
                            {statuses.map((item) => {
                                const Icon = item.icon;
                                const selected = status === item.value;

                                return (
                                    <motion.button
                                        key={item.value}
                                        type="button"
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setStatus(item.value)}
                                        className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-start transition ${
                                            selected
                                                ? "border-cyan-500/40 bg-cyan-500/10"
                                                : "theme-border theme-surface-secondary hover:border-cyan-500/30 hover:bg-[var(--surface-hover)]"
                                        }`}
                                    >
                                        <div
                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                                                selected
                                                    ? "bg-cyan-500/15 text-cyan-500"
                                                    : "theme-surface theme-text-secondary"
                                            }`}
                                        >
                                            <Icon size={20} />
                                        </div>

                                        <div className="flex-1">
                                            <p className="text-sm font-semibold theme-text">
                                                {item.label}
                                            </p>

                                            <p className="mt-1 text-xs theme-text-muted">
                                                {item.description}
                                            </p>
                                        </div>

                                        <div
                                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                                                selected
                                                    ? "border-cyan-500 bg-cyan-500"
                                                    : "border-[var(--text-muted)]"
                                            }`}
                                        >
                                            {selected && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                                            )}
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Footer */}
                        <div className="flex justify-end gap-3 border-t theme-border p-5">
                            <button
                                onClick={onClose}
                                className="h-11 rounded-xl border theme-border theme-surface-secondary px-5 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                            >
                                {isPersian ? "انصراف" : "Cancel"}
                            </button>

                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={() => onSubmit(order.id, status)}
                                className="h-11 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20"
                            >
                                {isPersian ? "ذخیره وضعیت" : "Save Status"}
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}