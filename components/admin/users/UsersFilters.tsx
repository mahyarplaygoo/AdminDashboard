"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { UserFilters } from "@/types/user";

interface UsersFiltersProps {
    filters: UserFilters;
    onFiltersChange: (filters: UserFilters) => void;
}

export default function UsersFilters({
    filters,
    onFiltersChange,
}: UsersFiltersProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const hasFilters =
        filters.search !== "" ||
        filters.role !== "all" ||
        filters.status !== "all";

    const updateFilter = (key: keyof UserFilters, value: string) => {
        onFiltersChange({
            ...filters,
            [key]: value,
        });
    };

    const focusClass =
        "focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]";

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
                        className={`absolute ${
                            isPersian ? "right-4" : "left-4"
                        } top-1/2 -translate-y-1/2 theme-text-muted`}
                    />

                    <input
                        value={filters.search}
                        onChange={(e) =>
                            updateFilter("search", e.target.value)
                        }
                        placeholder={
                            isPersian
                                ? "جستجو بر اساس نام، ایمیل، نام کاربری یا شماره..."
                                : "Search by name, email, username or phone..."
                        }
                        className={`theme-input h-12 w-full rounded-xl border theme-border ${
                            isPersian
                                ? "pr-12 pl-4"
                                : "pl-12 pr-4"
                        } text-sm theme-text outline-none transition placeholder:theme-text-muted ${focusClass}`}
                    />
                </div>

                <div className="flex flex-wrap gap-3">
                    {/* Role Filter */}
                    <div className="relative">
                        <SlidersHorizontal
                            size={15}
                            className={`absolute ${
                                isPersian ? "right-3" : "left-3"
                            } top-1/2 -translate-y-1/2 theme-text-muted`}
                        />

                        <select
                            value={filters.role}
                            onChange={(e) =>
                                updateFilter("role", e.target.value)
                            }
                            className={`theme-input h-12 min-w-36 appearance-none rounded-xl border theme-border ${
                                isPersian
                                    ? "pr-9 pl-4"
                                    : "pl-9 pr-4"
                            } text-sm theme-text outline-none transition ${focusClass}`}
                        >
                            <option value="all" className="theme-option">
                                {isPersian ? "تمام نقش‌ها" : "All Roles"}
                            </option>

                            <option value="admin" className="theme-option">
                                {isPersian ? "مدیر" : "Admin"}
                            </option>

                            <option value="moderator" className="theme-option">
                                {isPersian ? "ناظر" : "Moderator"}
                            </option>

                            <option value="user" className="theme-option">
                                {isPersian ? "کاربر عادی" : "User"}
                            </option>
                        </select>
                    </div>

                    {/* Status Filter */}
                    <select
                        value={filters.status}
                        onChange={(e) =>
                            updateFilter("status", e.target.value)
                        }
                        className={`theme-input h-12 min-w-36 rounded-xl border theme-border px-4 text-sm theme-text outline-none transition ${focusClass}`}
                    >
                        <option value="all" className="theme-option">
                            {isPersian ? "تمام وضعیت‌ها" : "All Statuses"}
                        </option>

                        <option value="active" className="theme-option">
                            {isPersian ? "فعال" : "Active"}
                        </option>

                        <option value="inactive" className="theme-option">
                            {isPersian ? "غیرفعال" : "Inactive"}
                        </option>

                        <option value="blocked" className="theme-option">
                            {isPersian ? "مسدود" : "Blocked"}
                        </option>
                    </select>

                    {/* Clear Filters */}
                    {hasFilters && (
                        <button
                            type="button"
                            onClick={() =>
                                onFiltersChange({
                                    search: "",
                                    role: "all",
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