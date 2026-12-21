"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

import type {
    ProductFilters,
    ProductCategoryOption,
} from "@/types/product";

interface ProductsFiltersProps {
    filters: ProductFilters;
    categories: ProductCategoryOption[];
    onChange: (filters: ProductFilters) => void;
}

export default function ProductsFilters({
    filters,
    categories,
    onChange,
}: ProductsFiltersProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const hasFilters =
        filters.search !== "" ||
        filters.category !== "all" ||
        filters.status !== "all";

    const update = (key: keyof ProductFilters, value: string) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    const selectClass =
        "h-12 rounded-xl border theme-border theme-input px-4 text-sm theme-text-secondary outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]";

    return (
        <div
            dir={direction}
            className="theme-card mb-6 rounded-2xl p-4"
        >
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                <div className="relative flex-1">
                    <Search
                        size={19}
                        className={`absolute ${
                            isPersian ? "right-4" : "left-4"
                        } top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                    />

                    <input
                        value={filters.search}
                        onChange={(e) => update("search", e.target.value)}
                        placeholder={
                            isPersian
                                ? "جستجوی نام محصول، شناسه یا دسته‌بندی..."
                                : "Search product name, slug or category..."
                        }
                        className={`h-12 w-full rounded-xl border theme-border theme-input ${
                            isPersian ? "pr-12 pl-4" : "pl-12 pr-4"
                        } text-sm theme-text outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]`}
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    <div className="relative">
                        <SlidersHorizontal
                            size={15}
                            className={`absolute ${
                                isPersian ? "right-3" : "left-3"
                            } top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                        />

                        <select
                            value={filters.category}
                            onChange={(e) =>
                                update("category", e.target.value)
                            }
                            className={`${selectClass} min-w-40 appearance-none theme-option ${
                                isPersian ? "pr-9 pl-4" : "pl-9 pr-4"
                            }`}
                        >
                            <option value="all">
                                {isPersian
                                    ? "تمام دسته‌بندی‌ها"
                                    : "All Categories"}
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category.value}
                                    value={category.value}
                                >
                                    {category.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <select
                        value={filters.status}
                        onChange={(e) =>
                            update("status", e.target.value)
                        }
                        className={`${selectClass} theme-option min-w-36`}
                    >
                        <option value="all">
                            {isPersian ? "تمام وضعیت‌ها" : "All Statuses"}
                        </option>

                        <option value="active">
                            {isPersian ? "فعال" : "Active"}
                        </option>

                        <option value="inactive">
                            {isPersian ? "غیرفعال" : "Inactive"}
                        </option>

                        <option value="out_of_stock">
                            {isPersian ? "ناموجود" : "Out of Stock"}
                        </option>
                    </select>

                    {hasFilters && (
                        <button
                            onClick={() =>
                                onChange({
                                    search: "",
                                    category: "all",
                                    status: "all",
                                })
                            }
                            className="flex h-12 items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 text-sm text-rose-500 transition hover:bg-rose-500/10"
                        >
                            <X size={16} />
                            {isPersian ? "پاک کردن" : "Clear Filters"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}