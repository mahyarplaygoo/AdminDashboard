"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    Package,
    Tag,
    Boxes,
    CalendarDays,
    DollarSign,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { ProductItem } from "@/types/product";

interface ProductDetailsModalProps {
    product: ProductItem | null;
    onClose: () => void;
}

export default function ProductDetailsModal({
    product,
    onClose,
}: ProductDetailsModalProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const statusLabels = {
        active: isPersian ? "فعال" : "Active",
        inactive: isPersian ? "غیرفعال" : "Inactive",
        out_of_stock: isPersian ? "ناموجود" : "Out of Stock",
    };

    const statusStyles = {
        active: "bg-emerald-500/10 text-emerald-500",
        inactive: "bg-amber-500/10 text-amber-500",
        out_of_stock: "bg-rose-500/10 text-rose-500",
    };

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const details = product
        ? [
              {
                  icon: DollarSign,
                  title: isPersian ? "قیمت" : "Price",
                  value: isPersian
                      ? `${formatNumber(product.price)} تومان`
                      : `${formatNumber(product.price)} Toman`,
              },
              {
                  icon: Boxes,
                  title: isPersian ? "موجودی" : "Stock",
                  value: formatNumber(product.stock),
              },
              {
                  icon: Tag,
                  title: isPersian ? "دسته‌بندی" : "Category",
                  value: product.category,
              },
              {
                  icon: Package,
                  title: isPersian ? "وضعیت" : "Status",
                  value: statusLabels[product.status],
                  status: product.status,
              },
              {
                  icon: CalendarDays,
                  title: isPersian ? "تاریخ ثبت" : "Created At",
                  value: product.createdAt,
              },
          ]
        : [];

    return (
        <AnimatePresence>
            {product && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    dir={direction}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="theme-card max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl shadow-2xl"
                    >
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <h3 className="font-bold theme-text">
                                {isPersian ? "جزئیات محصول" : "Product Details"}
                            </h3>

                            <button
                                onClick={onClose}
                                aria-label={isPersian ? "بستن" : "Close"}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="mb-6 overflow-hidden rounded-2xl border theme-border theme-surface-secondary">
                                <img
                                    src={product.image || "/placeholder.png"}
                                    alt={product.name}
                                    className="h-56 w-full object-contain p-4"
                                />
                            </div>

                            <h2 className="text-xl font-bold theme-text">
                                {product.name}
                            </h2>

                            <p
                                className="mt-2 text-sm theme-text-muted"
                                dir="ltr"
                            >
                                {product.slug}
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {details.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="rounded-xl border theme-border theme-surface-secondary p-4"
                                        >
                                            <div className="mb-3 flex items-center gap-2 theme-text-muted">
                                                <Icon
                                                    size={15}
                                                    style={{
                                                        color: "var(--primary)",
                                                    }}
                                                />

                                                <span className="text-xs">
                                                    {item.title}
                                                </span>
                                            </div>

                                            <p
                                                className={`text-sm font-semibold ${
                                                    "status" in item
                                                        ? statusStyles[item.status]
                                                        : "theme-text"
                                                }`}
                                            >
                                                {item.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-4 rounded-xl border theme-border theme-surface-secondary p-4">
                                <h4 className="mb-2 text-sm font-semibold theme-text">
                                    {isPersian
                                        ? "توضیحات محصول"
                                        : "Product Description"}
                                </h4>

                                <p className="text-sm leading-7 theme-text-secondary">
                                    {product.description ||
                                        (isPersian
                                            ? "توضیحاتی برای این محصول ثبت نشده است."
                                            : "No description has been added for this product.")}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}