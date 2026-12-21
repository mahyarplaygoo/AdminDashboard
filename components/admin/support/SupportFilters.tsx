"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

import type {
    TicketFilters as TicketFiltersType,
} from "@/types/support";

interface Props {
    filters: TicketFiltersType;
    onChange: (filters: TicketFiltersType) => void;
    isPersian: boolean;
}

export default function SupportFilters({
    filters,
    onChange,
    isPersian,
}: Props) {
    const selectClass =
        "theme-input theme-border theme-text-secondary h-11 w-full rounded-xl border px-3 text-xs outline-none transition focus:border-indigo-500/50";

    const hasFilters =
        filters.search ||
        filters.status !== "all" ||
        filters.priority !== "all" ||
        filters.category !== "all";

    const updateFilter = (
        key: keyof TicketFiltersType,
        value: string
    ) => {
        onChange({
            ...filters,
            [key]: value,
        });
    };

    const clearFilters = () => {
        onChange({
            search: "",
            status: "all",
            priority: "all",
            category: "all",
        });
    };

    return (
        <div className="theme-card mb-5 rounded-2xl p-4">
            <div className="mb-4 flex items-center gap-2">
                <SlidersHorizontal size={17} className="text-indigo-500" />

                <h3 className="text-sm font-bold theme-text">
                    {isPersian ? "فیلتر تیکت‌ها" : "Filter Tickets"}
                </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="relative">
                    <Search
                        size={17}
                        className={`absolute top-1/2 -translate-y-1/2 text-[var(--text-muted)] ${
                            isPersian ? "right-3" : "left-3"
                        }`}
                    />

                    <input
                        value={filters.search}
                        onChange={(e) =>
                            updateFilter("search", e.target.value)
                        }
                        placeholder={
                            isPersian
                                ? "جستجو در تیکت‌ها..."
                                : "Search tickets..."
                        }
                        className={`theme-input theme-border theme-text h-11 w-full rounded-xl border text-xs outline-none transition placeholder:text-[var(--text-muted)] focus:border-indigo-500/50 ${
                            isPersian ? "pr-10 pl-4" : "pl-10 pr-4"
                        }`}
                    />
                </div>

                <select
                    value={filters.status}
                    onChange={(e) =>
                        updateFilter("status", e.target.value)
                    }
                    className={selectClass}
                >
                    <option value="all">
                        {isPersian ? "همه وضعیت‌ها" : "All Statuses"}
                    </option>
                    <option value="open">
                        {isPersian ? "باز" : "Open"}
                    </option>
                    <option value="in_progress">
                        {isPersian ? "در حال بررسی" : "In Progress"}
                    </option>
                    <option value="waiting">
                        {isPersian ? "منتظر پاسخ" : "Waiting"}
                    </option>
                    <option value="closed">
                        {isPersian ? "بسته‌شده" : "Closed"}
                    </option>
                </select>

                <select
                    value={filters.priority}
                    onChange={(e) =>
                        updateFilter("priority", e.target.value)
                    }
                    className={selectClass}
                >
                    <option value="all">
                        {isPersian ? "همه اولویت‌ها" : "All Priorities"}
                    </option>
                    <option value="low">
                        {isPersian ? "کم" : "Low"}
                    </option>
                    <option value="medium">
                        {isPersian ? "متوسط" : "Medium"}
                    </option>
                    <option value="high">
                        {isPersian ? "زیاد" : "High"}
                    </option>
                    <option value="urgent">
                        {isPersian ? "فوری" : "Urgent"}
                    </option>
                </select>

                <select
                    value={filters.category}
                    onChange={(e) =>
                        updateFilter("category", e.target.value)
                    }
                    className={selectClass}
                >
                    <option value="all">
                        {isPersian ? "همه دسته‌بندی‌ها" : "All Categories"}
                    </option>
                    <option value="technical">
                        {isPersian ? "فنی" : "Technical"}
                    </option>
                    <option value="financial">
                        {isPersian ? "مالی" : "Financial"}
                    </option>
                    <option value="account">
                        {isPersian ? "حساب کاربری" : "Account"}
                    </option>
                    <option value="other">
                        {isPersian ? "سایر" : "Other"}
                    </option>
                </select>
            </div>

            {hasFilters && (
                <div className="mt-4 flex justify-end">
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="flex items-center gap-2 text-xs font-semibold text-rose-500 transition hover:text-rose-600"
                    >
                        <X size={15} />
                        {isPersian ? "پاک کردن فیلترها" : "Clear Filters"}
                    </button>
                </div>
            )}
        </div>
    );
}