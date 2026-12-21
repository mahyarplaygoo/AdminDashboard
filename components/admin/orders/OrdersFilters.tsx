"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";
import type { OrderFilters } from "@/types/order";
import { useI18n } from "@/i18n/I18nProvider";

interface OrdersFiltersProps {
    filters: OrderFilters;
    onChange: (filters: OrderFilters) => void;
}

export default function OrdersFilters({
    filters,
    onChange,
}: OrdersFiltersProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const hasFilters =
        filters.search !== "" ||
        filters.status !== "all" ||
        filters.paymentStatus !== "all";

    const update = (key: keyof OrderFilters, value: string) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    const selectClass =
        "h-12 min-w-40 appearance-none rounded-xl border theme-border theme-input px-4 text-sm theme-text-secondary outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]";

    return (
        <div
            dir={direction}
            className="theme-card mb-6 rounded-2xl p-4"
        >
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                {/* Search */}
                <div className="relative flex-1">
                    <Search
                        size={19}
                        className={`absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                            isPersian ? "right-4" : "left-4"
                        }`}
                    />

                    <input
                        value={filters.search}
                        onChange={(e) => update("search", e.target.value)}
                        placeholder={
                            isPersian
                                ? "جستجو بر اساس کد سفارش، نام مشتری، ایمیل..."
                                : "Search by order ID, customer name, email..."
                        }
                        className={`h-12 w-full rounded-xl border theme-border theme-input px-4 text-sm theme-text outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)] ${
                            isPersian ? "pr-12" : "pl-12"
                        }`}
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3">
                    {/* Order Status */}
                    <div className="relative">
                        <SlidersHorizontal
                            size={15}
                            className={`absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                                isPersian ? "right-3" : "left-3"
                            }`}
                        />

                        <select
                            value={filters.status}
                            onChange={(e) => update("status", e.target.value)}
                            className={`${selectClass} ${
                                isPersian ? "pr-9 pl-4" : "pl-9 pr-4"
                            }`}
                        >
                            <option className="theme-option" value="all">
                                {isPersian ? "تمام وضعیت‌ها" : "All Statuses"}
                            </option>

                            <option className="theme-option" value="pending">
                                {isPersian ? "در انتظار" : "Pending"}
                            </option>

                            <option className="theme-option" value="processing">
                                {isPersian ? "در حال پردازش" : "Processing"}
                            </option>

                            <option className="theme-option" value="completed">
                                {isPersian ? "تکمیل‌شده" : "Completed"}
                            </option>

                            <option className="theme-option" value="cancelled">
                                {isPersian ? "لغوشده" : "Cancelled"}
                            </option>
                        </select>
                    </div>

                    {/* Payment Status */}
                    <select
                        value={filters.paymentStatus}
                        onChange={(e) =>
                            update("paymentStatus", e.target.value)
                        }
                        className={selectClass}
                    >
                        <option className="theme-option" value="all">
                            {isPersian ? "تمام پرداخت‌ها" : "All Payments"}
                        </option>

                        <option className="theme-option" value="paid">
                            {isPersian ? "پرداخت‌شده" : "Paid"}
                        </option>

                        <option className="theme-option" value="unpaid">
                            {isPersian ? "پرداخت‌نشده" : "Unpaid"}
                        </option>

                        <option className="theme-option" value="refunded">
                            {isPersian ? "مستردشده" : "Refunded"}
                        </option>
                    </select>

                    {/* Clear Filters */}
                    {hasFilters && (
                        <button
                            onClick={() =>
                                onChange({
                                    search: "",
                                    status: "all",
                                    paymentStatus: "all",
                                })
                            }
                            className="flex h-12 items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 text-sm text-rose-500 transition hover:border-rose-500/40 hover:bg-rose-500/10"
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