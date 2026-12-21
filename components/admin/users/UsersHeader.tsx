"use client";

import { motion } from "framer-motion";
import {
    Users,
    UserPlus,
    Download,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

interface UsersHeaderProps {
    onAddUser: () => void;
    onExport: () => void;
}

export default function UsersHeader({
    onAddUser,
    onExport,
}: UsersHeaderProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    return (
        <motion.div
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
            {/* Title */}
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <div
                        className="flex h-9 w-9 items-center justify-center rounded-xl border"
                        style={{
                            borderColor: "var(--primary-soft)",
                            background: "var(--primary-soft)",
                            color: "var(--primary)",
                        }}
                    >
                        <Users size={18} />
                    </div>

                    <span
                        className="text-sm font-medium"
                        style={{ color: "var(--primary)" }}
                    >
                        {isPersian ? "مدیریت کاربران" : "User Management"}
                    </span>
                </div>

                <h1 className="mb-2 text-2xl font-bold theme-text md:text-3xl">
                    {isPersian ? "کاربران سیستم" : "System Users"}
                </h1>

                <p className="text-sm theme-text-secondary">
                    {isPersian
                        ? "مدیریت، بررسی و کنترل حساب‌های کاربری پلتفرم"
                        : "Manage, review and control platform user accounts"}
                </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
                <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onExport}
                    className="flex h-12 items-center gap-2 rounded-xl border theme-border theme-surface-secondary px-4 text-sm font-medium theme-text-secondary transition hover:border-[var(--primary)] hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                >
                    <Download size={17} />

                    {isPersian ? "خروجی Excel / CSV" : "Export Excel / CSV"}
                </motion.button>

                <motion.button
                    type="button"
                    whileHover={{
                        y: -2,
                        boxShadow: "0 10px 30px var(--primary-soft)",
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onAddUser}
                    className="theme-primary-button flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                    <UserPlus size={18} />

                    {isPersian ? "افزودن کاربر" : "Add User"}

                    <ArrowUpLeft
                        size={16}
                        className={isPersian ? "" : "rotate-180"}
                    />
                </motion.button>
            </div>
        </motion.div>
    );
}