"use client";

import { motion } from "framer-motion";
import { Package } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { ProductItem } from "@/types/product";
import ProductActions from "./ProductActions";

interface ProductsTableProps {
    products: ProductItem[];
    onView: (product: ProductItem) => void;
    onEdit: (product: ProductItem) => void;
    onDelete: (product: ProductItem) => void;
    onToggle: (product: ProductItem) => void;
}

export default function ProductsTable({
    products,
    onView,
    onEdit,
    onDelete,
    onToggle,
}: ProductsTableProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const statusLabels = {
        active: isPersian ? "فعال" : "Active",
        inactive: isPersian ? "غیرفعال" : "Inactive",
        out_of_stock: isPersian ? "ناموجود" : "Out of Stock",
    };

    return (
        <div
            dir={direction}
            className="theme-card overflow-hidden rounded-2xl"
        >
            {/* Header */}
            <div className="flex items-center justify-between border-b theme-border p-5">
                <div>
                    <h3 className="font-bold theme-text">
                        {isPersian ? "لیست محصولات" : "Products List"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "مدیریت و بررسی محصولات فروشگاه"
                            : "Manage and review store products"}
                    </p>
                </div>

                <span
                    className="rounded-lg border px-3 py-2 text-xs font-semibold"
                    style={{
                        background: "var(--primary-soft)",
                        color: "var(--primary)",
                        borderColor: "var(--primary-soft)",
                    }}
                >
                    {formatNumber(products.length)}{" "}
                    {isPersian ? "محصول" : "Products"}
                </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-start">
                    <thead>
                        <tr className="border-b theme-border bg-[var(--surface-secondary)] text-xs theme-text-muted">
                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "محصول" : "Product"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "دسته‌بندی" : "Category"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "قیمت" : "Price"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "موجودی" : "Stock"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "وضعیت" : "Status"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "تاریخ ثبت" : "Created At"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "عملیات" : "Actions"}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--border)]">
                        {products.map((product, index) => (
                            <motion.tr
                                key={product.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="transition-colors hover:bg-[var(--surface-hover)]"
                            >
                                {/* Product */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={product.image || "/placeholder.png"}
                                            alt={product.name}
                                            className="h-12 w-12 rounded-xl border theme-border theme-surface-secondary object-cover"
                                        />

                                        <div>
                                            <p className="text-sm font-semibold theme-text">
                                                {product.name}
                                            </p>

                                            <p
                                                className="mt-1 text-xs theme-text-muted"
                                                dir="ltr"
                                            >
                                                #{product.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Category */}
                                <td className="px-5 py-4">
                                    <span className="rounded-lg theme-surface-secondary px-3 py-1.5 text-xs theme-text-secondary">
                                        {product.category}
                                    </span>
                                </td>

                                {/* Price */}
                                <td className="px-5 py-4">
                                    <p className="text-sm font-semibold theme-text">
                                        {formatNumber(product.price)}
                                    </p>

                                    <p className="mt-1 text-[11px] theme-text-muted">
                                        {isPersian ? "تومان" : "Toman"}
                                    </p>
                                </td>

                                {/* Stock */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`text-sm font-semibold ${
                                            product.stock === 0
                                                ? "text-rose-500"
                                                : product.stock < 10
                                                    ? "text-amber-500"
                                                    : "text-emerald-500"
                                        }`}
                                    >
                                        {formatNumber(product.stock)}
                                    </span>
                                </td>

                                {/* Status */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs ${
                                            product.status === "active"
                                                ? "bg-emerald-500/10 text-emerald-500"
                                                : product.status === "inactive"
                                                    ? "bg-amber-500/10 text-amber-500"
                                                    : "bg-rose-500/10 text-rose-500"
                                        }`}
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                        {statusLabels[product.status]}
                                    </span>
                                </td>

                                {/* Created At */}
                                <td className="px-5 py-4 text-xs theme-text-secondary">
                                    {product.createdAt}
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <ProductActions
                                        product={product}
                                        onView={onView}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                        onToggle={onToggle}
                                    />
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {products.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl theme-surface-secondary">
                            <Package
                                size={28}
                                className="theme-text-muted"
                            />
                        </div>

                        <h3 className="font-semibold theme-text">
                            {isPersian
                                ? "محصولی پیدا نشد!"
                                : "No Products Found!"}
                        </h3>

                        <p className="mt-2 text-sm theme-text-muted">
                            {isPersian
                                ? "عبارت جستجو یا فیلترها را تغییر دهید."
                                : "Try changing your search or filters."}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}