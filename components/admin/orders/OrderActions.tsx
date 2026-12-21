"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
    MoreHorizontal,
    Eye,
    Edit3,
    Trash2,
} from "lucide-react";

import type { Order } from "@/types/order";
import { useI18n } from "@/i18n/I18nProvider";

interface OrderActionsProps {
    order: Order;
    onView: (order: Order) => void;
    onEdit: (order: Order) => void;
    onDelete: (order: Order) => void;
}

export default function OrderActions({
    order,
    onView,
    onEdit,
    onDelete,
}: OrderActionsProps) {
    const [open, setOpen] = useState(false);

    const { language, direction } = useI18n();

    const isRTL = direction === "rtl";

    const execute = (callback: () => void) => {
        callback();
        setOpen(false);
    };

    const menuItemClass =
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]";

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                aria-label={language === "fa" ? "عملیات سفارش" : "Order actions"}
                aria-expanded={open}
                className="flex h-9 w-9 items-center justify-center rounded-lg theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
            >
                <MoreHorizontal size={20} />
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <div
                            className="fixed inset-0 z-20"
                            onClick={() => setOpen(false)}
                        />

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.95,
                                y: -5,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.95,
                                y: -5,
                            }}
                            transition={{ duration: 0.15 }}
                            dir={direction}
                            className={`absolute top-11 z-30 w-48 overflow-hidden rounded-xl border theme-border theme-card p-1.5 shadow-xl ${
                                isRTL ? "left-0" : "right-0"
                            }`}
                        >
                            <button
                                onClick={() => execute(() => onView(order))}
                                className={menuItemClass}
                            >
                                <Eye size={16} />

                                {language === "fa"
                                    ? "جزئیات سفارش"
                                    : "Order Details"}
                            </button>

                            <button
                                onClick={() => execute(() => onEdit(order))}
                                className={menuItemClass}
                            >
                                <Edit3 size={16} />

                                {language === "fa"
                                    ? "تغییر وضعیت"
                                    : "Change Status"}
                            </button>

                            <div className="my-1 border-t theme-border" />

                            <button
                                onClick={() => execute(() => onDelete(order))}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-500 transition hover:bg-rose-500/10"
                            >
                                <Trash2 size={16} />

                                {language === "fa"
                                    ? "حذف سفارش"
                                    : "Delete Order"}
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}