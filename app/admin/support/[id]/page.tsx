"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";

import { AlertCircle } from "lucide-react";
import Link from "next/link";

import { useI18n } from "@/i18n/I18nProvider";

import { tickets, ticketMessages } from "@/data/support";

import type {
    Ticket,
    TicketMessage,
    TicketStatus,
    TicketPriority,
} from "@/types/support";

import TicketDetailsHeader from "@/components/admin/support/details/TicketDetailsHeader";
import TicketConversation from "@/components/admin/support/details/TicketConversation";
import TicketCustomerInfo from "@/components/admin/support/details/TicketCustomerInfo";
import TicketInformation from "@/components/admin/support/details/TicketInformation";
import TicketDescription from "@/components/admin/support/details/TicketDescription";

function TicketDetailsContent() {
    const params = useParams<{ id: string }>();
    const { language, direction } = useI18n();

    const isPersian = language === "fa";
    const ticketId = params.id;

    const originalTicket = tickets.find(
        (item) => item.id === ticketId
    );

    const [ticket, setTicket] = useState<Ticket | null>(
        originalTicket ? { ...originalTicket } : null
    );

    const [messages, setMessages] = useState<TicketMessage[]>(
        ticketMessages
            .filter((message) => message.ticketId === ticketId)
            .map((message) => ({ ...message }))
    );

    if (!ticket) {
        return (
            <div
                dir={direction}
                className="flex min-h-[60vh] flex-col items-center justify-center text-center"
            >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
                    <AlertCircle size={30} />
                </div>

                <h2 className="theme-text text-xl font-bold">
                    {isPersian
                        ? "تیکت موردنظر پیدا نشد"
                        : "Ticket Not Found"}
                </h2>

                <p className="theme-text-muted mt-2 text-sm">
                    {isPersian
                        ? "ممکن است این تیکت حذف شده باشد."
                        : "This ticket may have been removed."}
                </p>

                <Link
                    href="/admin/support"
                    className="mt-6 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600"
                >
                    {isPersian
                        ? "بازگشت به پشتیبانی"
                        : "Back to Support"}
                </Link>
            </div>
        );
    }

    const updateStatus = (status: TicketStatus) => {
        setTicket((previous) =>
            previous
                ? {
                    ...previous,
                    status,
                    updatedAt: new Date().toISOString(),
                }
                : previous
        );
    };

    const updatePriority = (priority: TicketPriority) => {
        setTicket((previous) =>
            previous
                ? {
                    ...previous,
                    priority,
                    updatedAt: new Date().toISOString(),
                }
                : previous
        );
    };

    const toggleTicketStatus = () => {
        updateStatus(
            ticket.status === "closed" ? "open" : "closed"
        );
    };

    const sendReply = (message: string) => {
        if (ticket.status === "closed") return;

        const now = new Date().toISOString();

        const newMessage: TicketMessage = {
            id: Date.now(),
            ticketId: ticket.id,
            sender: "admin",
            senderName: isPersian
                ? "مدیر پشتیبانی"
                : "Support Admin",
            message,
            createdAt: now,
        };

        setMessages((previous) => [
            ...previous,
            newMessage,
        ]);

        setTicket((previous) =>
            previous
                ? {
                    ...previous,
                    status: "in_progress",
                    updatedAt: now,
                    messagesCount: previous.messagesCount + 1,
                    lastMessage: message,
                }
                : previous
        );
    };

    return (
        <div
            dir={direction}
            className="space-y-6 pb-10"
        >
            <TicketDetailsHeader
                ticketId={ticket.id}
                subject={ticket.subject}
                status={ticket.status}
                isPersian={isPersian}
                onToggleStatus={toggleTicketStatus}
            />

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                <TicketConversation
                    messages={messages}
                    isPersian={isPersian}
                    isClosed={ticket.status === "closed"}
                    onSendReply={sendReply}
                />

                <div className="space-y-5">
                    <TicketCustomerInfo
                        user={ticket.user}
                        isPersian={isPersian}
                    />

                    <TicketInformation
                        ticket={ticket}
                        isPersian={isPersian}
                        onStatusChange={updateStatus}
                        onPriorityChange={updatePriority}
                    />

                    <TicketDescription
                        description={ticket.description}
                        isPersian={isPersian}
                    />
                </div>
            </div>
        </div>
    );
}

export default function TicketDetailsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500/20 border-t-indigo-500" />
                </div>
            }
        >
            <TicketDetailsContent />
        </Suspense>
    );
}