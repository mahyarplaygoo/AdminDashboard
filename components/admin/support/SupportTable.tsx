"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    MessageCircle,
    ArrowUpLeft,
    ArrowUpRight,
    Clock3,
    Ticket,
} from "lucide-react";

import type {
    Ticket as TicketType,
    TicketStatus,
    TicketPriority,
    TicketCategory,
} from "@/types/support";

interface Props {
    tickets: TicketType[];
    isPersian: boolean;
}

export default function SupportTable({
    tickets,
    isPersian,
}: Props) {
    const numberFormat = new Intl.NumberFormat(
        isPersian ? "fa-IR" : "en-US"
    );

    const statusStyles: Record<TicketStatus, string> = {
        open: "bg-rose-500/10 text-rose-500",
        in_progress: "bg-amber-500/10 text-amber-500",
        waiting: "bg-cyan-500/10 text-cyan-500",
        closed: "bg-emerald-500/10 text-emerald-500",
    };

    const priorityStyles: Record<TicketPriority, string> = {
        low: "bg-slate-500/10 text-slate-500",
        medium: "bg-cyan-500/10 text-cyan-500",
        high: "bg-orange-500/10 text-orange-500",
        urgent: "bg-rose-500/10 text-rose-500",
    };

    const statusLabels: Record<TicketStatus, string> = {
        open: isPersian ? "باز" : "Open",
        in_progress: isPersian ? "در حال بررسی" : "In Progress",
        waiting: isPersian ? "منتظر پاسخ" : "Waiting",
        closed: isPersian ? "بسته‌شده" : "Closed",
    };

    const priorityLabels: Record<TicketPriority, string> = {
        low: isPersian ? "کم" : "Low",
        medium: isPersian ? "متوسط" : "Medium",
        high: isPersian ? "زیاد" : "High",
        urgent: isPersian ? "فوری" : "Urgent",
    };

    const categoryLabels: Record<TicketCategory, string> = {
        technical: isPersian ? "فنی" : "Technical",
        financial: isPersian ? "مالی" : "Financial",
        account: isPersian ? "حساب کاربری" : "Account",
        other: isPersian ? "سایر" : "Other",
    };

    const formatDate = (date: string) => {
        return new Intl.DateTimeFormat(
            isPersian ? "fa-IR" : "en-US",
            {
                month: "short",
                day: "numeric",
            }
        ).format(new Date(date));
    };

    return (
        <div className="theme-card overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b theme-border p-5">
                <div>
                    <h3 className="font-bold theme-text">
                        {isPersian ? "لیست تیکت‌ها" : "Ticket List"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "درخواست‌های ثبت‌شده کاربران"
                            : "User support requests"}
                    </p>
                </div>

                <span className="rounded-lg bg-indigo-500/10 px-3 py-2 text-xs font-bold text-indigo-500">
                    {numberFormat.format(tickets.length)}{" "}
                    {isPersian ? "تیکت" : "Tickets"}
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-sm">
                    <thead>
                        <tr className="border-b theme-border bg-[var(--surface-secondary)] text-xs theme-text-muted">
                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "شناسه تیکت" : "Ticket ID"}
                            </th>

                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "موضوع و کاربر" : "Subject & User"}
                            </th>

                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "دسته‌بندی" : "Category"}
                            </th>

                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "اولویت" : "Priority"}
                            </th>

                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "وضعیت" : "Status"}
                            </th>

                            <th className="px-5 py-4 text-start font-semibold">
                                {isPersian ? "آخرین بروزرسانی" : "Last Update"}
                            </th>

                            <th className="px-5 py-4 text-center font-semibold">
                                {isPersian ? "پیام‌ها" : "Messages"}
                            </th>

                            <th className="px-5 py-4 text-center font-semibold">
                                {isPersian ? "مشاهده" : "View"}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--border)]">
                        {tickets.map((ticket, index) => (
                            <motion.tr
                                key={ticket.id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="group transition hover:bg-[var(--surface-hover)]"
                            >
                                <td className="px-5 py-4">
                                    <span className="font-bold text-indigo-500">
                                        {ticket.id}
                                    </span>
                                </td>

                                <td className="max-w-[280px] px-5 py-4">
                                    <p className="truncate font-bold theme-text">
                                        {ticket.subject}
                                    </p>

                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="text-xs theme-text-secondary">
                                            {ticket.user.name}
                                        </span>

                                        <span className="text-[10px] theme-text-muted">
                                            {ticket.user.email}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-5 py-4">
                                    <span className="rounded-lg bg-[var(--surface-secondary)] px-2.5 py-1.5 text-xs theme-text-secondary">
                                        {categoryLabels[ticket.category]}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${priorityStyles[ticket.priority]}`}
                                    >
                                        {priorityLabels[ticket.priority]}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <span
                                        className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold ${statusStyles[ticket.status]}`}
                                    >
                                        {statusLabels[ticket.status]}
                                    </span>
                                </td>

                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2 text-xs theme-text-secondary">
                                        <Clock3
                                            size={14}
                                            className="theme-text-muted"
                                        />
                                        {formatDate(ticket.updatedAt)}
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-center">
                                    <div className="inline-flex items-center gap-1.5 text-xs theme-text-secondary">
                                        <MessageCircle
                                            size={15}
                                            className="text-indigo-500"
                                        />
                                        {numberFormat.format(
                                            ticket.messagesCount
                                        )}
                                    </div>
                                </td>

                                <td className="px-5 py-4 text-center">
                                    <Link
                                        href={`/admin/support/${ticket.id}`}
                                        aria-label={
                                            isPersian
                                                ? "مشاهده تیکت"
                                                : "View ticket"
                                        }
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 transition hover:bg-indigo-500 hover:text-white"
                                    >
                                        {isPersian ? (
                                            <ArrowUpLeft size={17} />
                                        ) : (
                                            <ArrowUpRight size={17} />
                                        )}
                                    </Link>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {tickets.length === 0 && (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-secondary)]">
                            <Ticket
                                size={25}
                                className="theme-text-muted"
                            />
                        </div>

                        <h3 className="font-bold theme-text">
                            {isPersian
                                ? "تیکتی پیدا نشد"
                                : "No tickets found"}
                        </h3>

                        <p className="mt-2 text-xs theme-text-muted">
                            {isPersian
                                ? "فیلترها یا عبارت جستجو را تغییر دهید."
                                : "Try changing your filters or search."}
                        </p>
                    </div>
                )}
            </div>

            {tickets.length > 0 && (
                <div className="flex items-center justify-between border-t theme-border px-5 py-4">
                    <p className="text-xs theme-text-muted">
                        {isPersian
                            ? `نمایش ${numberFormat.format(tickets.length)} تیکت`
                            : `Showing ${numberFormat.format(tickets.length)} tickets`}
                    </p>

                    <span className="text-xs font-semibold text-indigo-500">
                        {isPersian ? "جدیدترین تیکت‌ها" : "Latest Tickets"}
                    </span>
                </div>
            )}
        </div>
    );
}