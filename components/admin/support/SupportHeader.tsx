"use client";

import { motion } from "framer-motion";
import { Headset, Download, Plus } from "lucide-react";

interface Props {
    isPersian: boolean;
    onExport: () => void;
}

export default function SupportHeader({
    isPersian,
    onExport,
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center"
        >
            <div>
                <div className="mb-3 flex items-center gap-2 text-indigo-500">
                    <Headset size={18} />
                    <span className="text-xs font-bold">
                        {isPersian ? "مدیریت پشتیبانی" : "SUPPORT CENTER"}
                    </span>
                </div>

                <h1 className="text-2xl font-black theme-text md:text-3xl">
                    {isPersian ? "تیکت‌های پشتیبانی" : "Support Tickets"}
                </h1>

                <p className="mt-2 text-sm theme-text-secondary">
                    {isPersian
                        ? "مدیریت درخواست‌ها و پاسخگویی به کاربران"
                        : "Manage support requests and respond to users"}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    onClick={onExport}
                    className="flex items-center gap-2 rounded-xl border theme-border theme-surface-secondary px-4 py-3 text-sm font-semibold theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                >
                    <Download size={17} />
                    {isPersian ? "خروجی گرفتن" : "Export"}
                </button>

                <button
                    type="button"
                    className="flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-600"
                >
                    <Plus size={18} />
                    {isPersian ? "ایجاد تیکت" : "Create Ticket"}
                </button>
            </div>
        </motion.div>
    );
}