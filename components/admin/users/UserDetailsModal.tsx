"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    Mail,
    Phone,
    CalendarDays,
    ShieldCheck,
    UserRound,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { UserItem } from "@/types/user";

interface UserDetailsModalProps {
    user: UserItem | null;
    onClose: () => void;
}

export default function UserDetailsModal({
    user,
    onClose,
}: UserDetailsModalProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const roleLabels = {
        admin: isPersian ? "مدیر سیستم" : "Administrator",
        moderator: isPersian ? "ناظر" : "Moderator",
        user: isPersian ? "کاربر عادی" : "Regular User",
    };

    const statusLabels = {
        active: isPersian ? "فعال" : "Active",
        inactive: isPersian ? "غیرفعال" : "Inactive",
        blocked: isPersian ? "مسدود" : "Blocked",
    };

    const statusColors = {
        active: "bg-emerald-500/10 text-emerald-500",
        inactive: "bg-amber-500/10 text-amber-500",
        blocked: "bg-rose-500/10 text-rose-500",
    };

    return (
        <AnimatePresence>
            {user && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        dir={direction}
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="theme-card w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <h3 className="font-bold theme-text">
                                {isPersian
                                    ? "اطلاعات کاربر"
                                    : "User Details"}
                            </h3>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label={isPersian ? "بستن" : "Close"}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-rose-500/10 hover:text-rose-500"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-6">
                            {/* User Profile */}
                            <div className="mb-7 flex flex-col items-center text-center">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="mb-4 h-20 w-20 rounded-2xl object-cover"
                                    />
                                ) : (
                                    <div
                                        className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl text-3xl font-bold text-white"
                                        style={{
                                            background: "var(--theme-gradient)",
                                            boxShadow: "0 8px 25px var(--primary-soft)",
                                        }}
                                    >
                                        {user.name.charAt(0)}
                                    </div>
                                )}

                                <h2 className="text-xl font-bold theme-text">
                                    {user.name}
                                </h2>

                                <p
                                    className="mt-1 text-sm theme-text-muted"
                                    dir="ltr"
                                >
                                    @{user.username}
                                </p>

                                <span
                                    className="mt-3 rounded-lg px-3 py-1.5 text-xs font-medium"
                                    style={{
                                        background: "var(--primary-soft)",
                                        color: "var(--primary)",
                                    }}
                                >
                                    {roleLabels[user.role]}
                                </span>
                            </div>

                            {/* User Information */}
                            <div className="space-y-3">
                                {[
                                    {
                                        icon: Mail,
                                        label: isPersian ? "ایمیل" : "Email",
                                        value: user.email,
                                    },
                                    {
                                        icon: Phone,
                                        label: isPersian
                                            ? "شماره تماس"
                                            : "Phone Number",
                                        value:
                                            user.phone ||
                                            (isPersian
                                                ? "ثبت نشده"
                                                : "Not provided"),
                                    },
                                    {
                                        icon: ShieldCheck,
                                        label: isPersian
                                            ? "وضعیت حساب"
                                            : "Account Status",
                                        value: statusLabels[user.status],
                                        status: user.status,
                                    },
                                    {
                                        icon: CalendarDays,
                                        label: isPersian
                                            ? "تاریخ عضویت"
                                            : "Join Date",
                                        value: user.joinedAt,
                                    },
                                    {
                                        icon: UserRound,
                                        label: isPersian
                                            ? "شناسه کاربر"
                                            : "User ID",
                                        value: `#${user.id}`,
                                    },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="flex items-center justify-between gap-3 rounded-xl border theme-border theme-surface-secondary p-4"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Icon
                                                    size={17}
                                                    className="shrink-0"
                                                    style={{
                                                        color: "var(--primary)",
                                                    }}
                                                />

                                                <span className="text-sm theme-text-secondary">
                                                    {item.label}
                                                </span>
                                            </div>

                                            <span
                                                className={`text-sm ${
                                                    item.status
                                                        ? statusColors[item.status]
                                                        : "theme-text"
                                                }`}
                                                dir="auto"
                                            >
                                                {item.value}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}