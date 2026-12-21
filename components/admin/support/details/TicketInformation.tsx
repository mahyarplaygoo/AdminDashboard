
"use client";

import {
    AlertCircle,
    CalendarDays,
    CheckCircle2,
    Clock,
    Tag,
} from "lucide-react";

import type {
    Ticket,
    TicketStatus,
    TicketPriority,
} from "@/types/support";

interface Props {
    ticket: Ticket;
    isPersian: boolean;
    onStatusChange: (status: TicketStatus) => void;
    onPriorityChange: (priority: TicketPriority) => void;
}

const statusConfig = {
    open: {
        fa: "باز",
        en: "Open",
    },
    in_progress: {
        fa: "در حال بررسی",
        en: "In Progress",
    },
    waiting: {
        fa: "در انتظار پاسخ",
        en: "Waiting",
    },
    closed: {
        fa: "بسته شده",
        en: "Closed",
    },
};

const priorityConfig = {
    low: {
        fa: "کم",
        en: "Low",
    },
    medium: {
        fa: "متوسط",
        en: "Medium",
    },
    high: {
        fa: "زیاد",
        en: "High",
    },
    urgent: {
        fa: "فوری",
        en: "Urgent",
    },
};

const categoryLabels = {
    technical: {
        fa: "مشکلات فنی",
        en: "Technical",
    },
    financial: {
        fa: "مالی و پرداخت",
        en: "Financial",
    },
    account: {
        fa: "حساب کاربری",
        en: "Account",
    },
    other: {
        fa: "سایر موارد",
        en: "Other",
    },
};

export default function TicketInformation({
    ticket,
    isPersian,
    onStatusChange,
    onPriorityChange,
}: Props) {
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString(
            isPersian ? "fa-IR" : "en-US",
            {
                year: "numeric",
                month: "long",
                day: "numeric",
            }
        );
    };

    return (
        <div className="theme-card rounded-3xl p-5">
            <h3 className="theme-text mb-5 font-bold">
                {isPersian
                    ? "مشخصات تیکت"
                    : "Ticket Details"}
            </h3>

            <div className="space-y-5">
                {/* Status */}

                <div>
                    <label className="theme-text-muted mb-2 flex items-center gap-2 text-xs">
                        <CheckCircle2 size={15} />
                        {isPersian ? "وضعیت" : "Status"}
                    </label>

                    <select
                        value={ticket.status}
                        onChange={(event) =>
                            onStatusChange(
                                event.target.value as TicketStatus
                            )
                        }
                        className="theme-input theme-border theme-text w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                        {Object.entries(statusConfig).map(
                            ([value, config]) => (
                                <option
                                    key={value}
                                    value={value}
                                    className="theme-option"
                                >
                                    {isPersian
                                        ? config.fa
                                        : config.en}
                                </option>
                            )
                        )}
                    </select>
                </div>

                {/* Priority */}

                <div>
                    <label className="theme-text-muted mb-2 flex items-center gap-2 text-xs">
                        <AlertCircle size={15} />
                        {isPersian ? "اولویت" : "Priority"}
                    </label>

                    <select
                        value={ticket.priority}
                        onChange={(event) =>
                            onPriorityChange(
                                event.target.value as TicketPriority
                            )
                        }
                        className="theme-input theme-border theme-text w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                        {Object.entries(priorityConfig).map(
                            ([value, config]) => (
                                <option
                                    key={value}
                                    value={value}
                                    className="theme-option"
                                >
                                    {isPersian
                                        ? config.fa
                                        : config.en}
                                </option>
                            )
                        )}
                    </select>
                </div>

                {/* Category */}

                <div>
                    <label className="theme-text-muted mb-2 flex items-center gap-2 text-xs">
                        <Tag size={15} />
                        {isPersian ? "دسته‌بندی" : "Category"}
                    </label>

                    <div className="theme-surface-secondary theme-text rounded-xl px-3 py-3 text-sm">
                        {isPersian
                            ? categoryLabels[ticket.category].fa
                            : categoryLabels[ticket.category].en}
                    </div>
                </div>

                {/* Created At */}

                <div>
                    <label className="theme-text-muted mb-2 flex items-center gap-2 text-xs">
                        <CalendarDays size={15} />
                        {isPersian ? "تاریخ ثبت" : "Created At"}
                    </label>

                    <p className="theme-text text-sm">
                        {formatDate(ticket.createdAt)}
                    </p>
                </div>

                {/* Updated At */}

                <div>
                    <label className="theme-text-muted mb-2 flex items-center gap-2 text-xs">
                        <Clock size={15} />
                        {isPersian
                            ? "آخرین بروزرسانی"
                            : "Last Updated"}
                    </label>

                    <p className="theme-text text-sm">
                        {formatDate(ticket.updatedAt)}
                    </p>
                </div>
            </div>
        </div>
    );
}
