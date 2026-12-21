"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    MoreHorizontal,
    Eye,
    Ban,
    CheckCircle,
    Trash2,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { UserItem } from "@/types/user";

interface UserActionsProps {
    user: UserItem;
    onView: (user: UserItem) => void;
    onToggleStatus: (user: UserItem) => void;
    onDelete: (user: UserItem) => void;
}

export default function UserActions({
    user,
    onView,
    onToggleStatus,
    onDelete,
}: UserActionsProps) {
    const [open, setOpen] = useState(false);

    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const execute = (callback: (user: UserItem) => void) => {
        callback(user);
        setOpen(false);
    };

    const menuItemClass =
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]";

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label={isPersian ? "عملیات کاربر" : "User actions"}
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
                            className={`absolute ${
                                isPersian ? "left-0" : "right-0"
                            } top-11 z-30 w-48 overflow-hidden rounded-xl border theme-border theme-card p-1.5 shadow-2xl`}
                        >
                            {/* View Details */}
                            <button
                                type="button"
                                onClick={() => execute(onView)}
                                className={menuItemClass}
                            >
                                <Eye size={16} />

                                {isPersian
                                    ? "مشاهده جزئیات"
                                    : "View Details"}
                            </button>

                            {/* Toggle Status */}
                            <button
                                type="button"
                                onClick={() => execute(onToggleStatus)}
                                className={menuItemClass}
                            >
                                {user.status === "blocked" ? (
                                    <>
                                        <CheckCircle
                                            size={16}
                                            className="text-emerald-500"
                                        />

                                        {isPersian
                                            ? "فعال‌سازی کاربر"
                                            : "Activate User"}
                                    </>
                                ) : (
                                    <>
                                        <Ban
                                            size={16}
                                            className="text-amber-500"
                                        />

                                        {isPersian
                                            ? "مسدود کردن کاربر"
                                            : "Block User"}
                                    </>
                                )}
                            </button>

                            <div className="my-1 border-t theme-border" />

                            {/* Delete */}
                            <button
                                type="button"
                                onClick={() => execute(onDelete)}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-rose-500 transition hover:bg-rose-500/10"
                            >
                                <Trash2 size={16} />

                                {isPersian
                                    ? "حذف کاربر"
                                    : "Delete User"}
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}