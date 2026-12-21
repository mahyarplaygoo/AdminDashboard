"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Users } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { UserItem } from "@/types/user";
import UserActions from "./UserActions";

interface UsersTableProps {
    users: UserItem[];
    onView: (user: UserItem) => void;
    onToggleStatus: (user: UserItem) => void;
    onDelete: (user: UserItem) => void;
}

export default function UsersTable({
    users,
    onView,
    onToggleStatus,
    onDelete,
}: UsersTableProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const roleLabels = {
        admin: isPersian ? "مدیر" : "Admin",
        moderator: isPersian ? "ناظر" : "Moderator",
        user: isPersian ? "کاربر" : "User",
    };

    const statusLabels = {
        active: isPersian ? "فعال" : "Active",
        inactive: isPersian ? "غیرفعال" : "Inactive",
        blocked: isPersian ? "مسدود" : "Blocked",
    };

    const statusStyles = {
        active: "bg-emerald-500/10 text-emerald-500",
        inactive: "bg-amber-500/10 text-amber-500",
        blocked: "bg-rose-500/10 text-rose-500",
    };

    return (
        <div
            dir={direction}
            className="theme-card overflow-hidden rounded-2xl"
        >
            <div className="flex items-center justify-between border-b theme-border p-5">
                <div>
                    <h3 className="font-bold theme-text">
                        {isPersian ? "لیست کاربران" : "Users List"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "مدیریت و بررسی حساب‌های کاربری"
                            : "Manage and review user accounts"}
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
                    {formatNumber(users.length)}{" "}
                    {isPersian ? "کاربر" : "Users"}
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-start">
                    <thead>
                        <tr className="border-b theme-border bg-[var(--surface-secondary)] text-xs theme-text-muted">
                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "کاربر" : "User"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "اطلاعات تماس" : "Contact Information"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "نقش" : "Role"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "وضعیت" : "Status"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "تاریخ عضویت" : "Join Date"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "عملیات" : "Actions"}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--border)]">
                        {users.map((user, index) => (
                            <motion.tr
                                key={user.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="transition-colors hover:bg-[var(--surface-hover)]"
                            >
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        {user.avatar ? (
                                            <img
                                                src={user.avatar}
                                                alt={user.name}
                                                className="h-10 w-10 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div
                                                className="flex h-10 w-10 items-center justify-center rounded-xl font-bold"
                                                style={{
                                                    background: "var(--primary-soft)",
                                                    color: "var(--primary)",
                                                }}
                                            >
                                                {user.name.charAt(0)}
                                            </div>
                                        )}

                                        <div>
                                            <p className="text-sm font-semibold theme-text">
                                                {user.name}
                                            </p>

                                            <p
                                                className="mt-1 text-xs theme-text-muted"
                                                dir="ltr"
                                            >
                                                @{user.username}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-xs theme-text-secondary">
                                            <Mail
                                                size={13}
                                                className="shrink-0"
                                                style={{ color: "var(--primary)" }}
                                            />

                                            <span dir="ltr">
                                                {user.email}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs theme-text-muted">
                                            <Phone
                                                size={13}
                                                className="shrink-0"
                                            />

                                            <span dir="ltr">
                                                {user.phone ||
                                                    (isPersian
                                                        ? "ثبت نشده"
                                                        : "Not provided")}
                                            </span>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className="rounded-lg border px-3 py-1.5 text-xs"
                                        style={{
                                            borderColor: "var(--primary-soft)",
                                            background: "var(--primary-soft)",
                                            color: "var(--primary)",
                                        }}
                                    >
                                        {roleLabels[user.role]}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs ${statusStyles[user.status]}`}
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                        {statusLabels[user.status]}
                                    </span>
                                </td>

                                <td className="px-5 py-4 text-xs theme-text-secondary">
                                    {user.joinedAt}
                                </td>

                                <td className="px-5 py-4">
                                    <UserActions
                                        user={user}
                                        onView={onView}
                                        onToggleStatus={onToggleStatus}
                                        onDelete={onDelete}
                                    />
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {users.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl theme-surface-secondary">
                            <Users
                                size={28}
                                className="theme-text-muted"
                            />
                        </div>

                        <h3 className="font-semibold theme-text">
                            {isPersian ? "کاربری پیدا نشد!" : "No users found!"}
                        </h3>

                        <p className="mt-2 text-sm theme-text-muted">
                            {isPersian
                                ? "فیلترها یا عبارت جستجو را تغییر دهید."
                                : "Try changing the filters or search query."}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}