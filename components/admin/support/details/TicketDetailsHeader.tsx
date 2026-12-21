
"use client";

import Link from "next/link";

import {
    ArrowRight,
    ArrowLeft,
    CheckCircle2,
    RefreshCw,
} from "lucide-react";

import type { TicketStatus } from "@/types/support";

interface TicketDetailsHeaderProps {
    ticketId: string;
    subject: string;
    status: TicketStatus;
    isPersian: boolean;
    onToggleStatus: () => void;
}

const statusConfig = {
    open: {
        fa: "باز",
        en: "Open",
        className: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    },
    in_progress: {
        fa: "در حال بررسی",
        en: "In Progress",
        className: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    },
    waiting: {
        fa: "در انتظار پاسخ",
        en: "Waiting",
        className: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    },
    closed: {
        fa: "بسته شده",
        en: "Closed",
        className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    },
};

export default function TicketDetailsHeader({
    ticketId,
    subject,
    status,
    isPersian,
    onToggleStatus,
}: TicketDetailsHeaderProps) {
    const currentStatus = statusConfig[status];

    const isClosed = status === "closed";

    return (
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            {/* Title */}

            <div>
                <Link
                    href="/admin/support"
                    className="theme-text-muted mb-4 inline-flex items-center gap-2 text-sm transition hover:text-indigo-500"
                >
                    {isPersian ? (
                        <ArrowRight size={17} />
                    ) : (
                        <ArrowLeft size={17} />
                    )}

                    {isPersian
                        ? "بازگشت به لیست تیکت‌ها"
                        : "Back to Tickets"}
                </Link>

                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="theme-text text-2xl font-bold">
                        {subject}
                    </h1>

                    <span className="theme-text-muted theme-surface-secondary rounded-lg px-3 py-1.5 text-xs font-semibold">
                        {ticketId}
                    </span>
                </div>

                <p className="theme-text-muted mt-2 text-sm">
                    {isPersian
                        ? "مدیریت و پاسخگویی به درخواست کاربر"
                        : "Manage and respond to customer request"}
                </p>
            </div>

            {/* Actions */}

            <div className="flex flex-wrap items-center gap-3">
                <span
                    className={`rounded-full border px-3 py-2 text-xs font-semibold ${currentStatus.className}`}
                >
                    {isPersian
                        ? currentStatus.fa
                        : currentStatus.en}
                </span>

                <button
                    type="button"
                    onClick={onToggleStatus}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                        isClosed
                            ? "border-indigo-500/20 bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20"
                            : "border-emerald-500/20 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                    }`}
                >
                    {isClosed ? (
                        <RefreshCw size={17} />
                    ) : (
                        <CheckCircle2 size={17} />
                    )}

                    {isClosed
                        ? isPersian
                            ? "بازگشایی تیکت"
                            : "Reopen Ticket"
                        : isPersian
                            ? "بستن تیکت"
                            : "Close Ticket"}
                </button>
            </div>
        </div>
    );
}
