"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    MoreHorizontal,
    Eye,
    Edit3,
    Trash2,
    Power,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { ProductItem } from "@/types/product";

interface ProductActionsProps {
    product: ProductItem;
    onView: (product: ProductItem) => void;
    onEdit: (product: ProductItem) => void;
    onDelete: (product: ProductItem) => void;
    onToggle: (product: ProductItem) => void;
}

export default function ProductActions({
    product,
    onView,
    onEdit,
    onDelete,
    onToggle,
}: ProductActionsProps) {
    const [open, setOpen] = useState(false);

    const { language, direction } = useI18n();
    const isPersian = language === "fa";

    const close = (callback: () => void) => {
        callback();
        setOpen(false);
    };

    const menuItemClass =
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]";

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                aria-label={isPersian ? "عملیات محصول" : "Product actions"}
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
                            dir={direction}
                            initial={{ opacity: 0, scale: 0.95, y: -5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`absolute top-11 z-30 w-48 overflow-hidden rounded-xl border theme-border theme-card p-1.5 shadow-2xl ${
                                isPersian ? "left-0" : "right-0"
                            }`}
                        >
                            <button
                                onClick={() => close(() => onView(product))}
                                className={menuItemClass}
                            >
                                <Eye size={16} />
                                {isPersian ? "مشاهده محصول" : "View Product"}
                            </button>

                            <button
                                onClick={() => close(() => onEdit(product))}
                                className={menuItemClass}
                            >
                                <Edit3 size={16} />
                                {isPersian ? "ویرایش محصول" : "Edit Product"}
                            </button>

                            <button
                                onClick={() => close(() => onToggle(product))}
                                className={menuItemClass}
                            >
                                <Power size={16} />
                                {product.status === "active"
                                    ? isPersian
                                        ? "غیرفعال کردن"
                                        : "Deactivate"
                                    : isPersian
                                        ? "فعال‌سازی"
                                        : "Activate"}
                            </button>

                            <div className="my-1 border-t theme-border" />

                            <button
                                onClick={() => close(() => onDelete(product))}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm text-rose-500 transition hover:bg-rose-500/10"
                            >
                                <Trash2 size={16} />
                                {isPersian ? "حذف محصول" : "Delete Product"}
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}