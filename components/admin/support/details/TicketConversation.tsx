
"use client";

import { MessageSquare } from "lucide-react";

import type { TicketMessage as TicketMessageType } from "@/types/support";

import TicketMessage from "./TicketMessage";
import TicketReply from "./TicketReply";

interface Props {
    messages: TicketMessageType[];
    isPersian: boolean;
    isClosed: boolean;
    onSendReply: (message: string) => void;
}

export default function TicketConversation({
    messages,
    isPersian,
    isClosed,
    onSendReply,
}: Props) {
    return (
        <div className="theme-card overflow-hidden rounded-3xl">
            {/* Header */}

            <div className="flex items-center justify-between border-b theme-border px-5 py-5 md:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                        <MessageSquare size={21} />
                    </div>

                    <div>
                        <h2 className="theme-text font-bold">
                            {isPersian
                                ? "گفت‌وگوی تیکت"
                                : "Ticket Conversation"}
                        </h2>

                        <p className="theme-text-muted mt-1 text-xs">
                            {messages.length}{" "}
                            {isPersian ? "پیام" : "Messages"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages */}

            <div className="min-h-[400px] space-y-6 p-5 md:p-6">
                {messages.length === 0 ? (
                    <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-500">
                            <MessageSquare size={25} />
                        </div>

                        <h3 className="theme-text font-semibold">
                            {isPersian
                                ? "هنوز پیامی ثبت نشده"
                                : "No Messages Yet"}
                        </h3>

                        <p className="theme-text-muted mt-2 text-sm">
                            {isPersian
                                ? "اولین پاسخ را برای کاربر ارسال کنید."
                                : "Send the first reply to the customer."}
                        </p>
                    </div>
                ) : (
                    messages.map((message) => (
                        <TicketMessage
                            key={message.id}
                            message={message}
                            isPersian={isPersian}
                        />
                    ))
                )}
            </div>

            {/* Reply */}

            <TicketReply
                isPersian={isPersian}
                disabled={isClosed}
                onSend={onSendReply}
            />
        </div>
    );
}
