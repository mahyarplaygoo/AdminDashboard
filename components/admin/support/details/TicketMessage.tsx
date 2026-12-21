
"use client";

import { motion } from "framer-motion";
import { User, ShieldCheck } from "lucide-react";

import type { TicketMessage as TicketMessageType } from "@/types/support";

interface Props {
    message: TicketMessageType;
    isPersian: boolean;
}

export default function TicketMessage({
    message,
    isPersian,
}: Props) {
    const isAdmin = message.sender === "admin";

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString(
            isPersian ? "fa-IR" : "en-US",
            {
                month: "short",
                day: "numeric",
            }
        );
    };

    const formatTime = (date: string) => {
        return new Date(date).toLocaleTimeString(
            isPersian ? "fa-IR" : "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
            }
        );
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`flex gap-3 ${
                isAdmin ? "flex-row-reverse" : "flex-row"
            }`}
        >
            <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isAdmin
                        ? "bg-indigo-500/10 text-indigo-500"
                        : "theme-surface-secondary theme-text-secondary"
                }`}
            >
                {isAdmin ? (
                    <ShieldCheck size={19} />
                ) : (
                    <User size={19} />
                )}
            </div>

            <div
                className={`flex max-w-[85%] flex-col gap-2 ${
                    isAdmin ? "items-end" : "items-start"
                }`}
            >
                <div
                    className={`flex flex-wrap items-center gap-2 ${
                        isAdmin ? "flex-row-reverse" : ""
                    }`}
                >
                    <span className="theme-text text-sm font-semibold">
                        {message.senderName}
                    </span>

                    <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                            isAdmin
                                ? "bg-indigo-500/10 text-indigo-500"
                                : "theme-surface-secondary theme-text-muted"
                        }`}
                    >
                        {isAdmin
                            ? isPersian
                                ? "پشتیبانی"
                                : "Support"
                            : isPersian
                                ? "کاربر"
                                : "Customer"}
                    </span>

                    <span className="theme-text-muted text-[11px]">
                        {formatDate(message.createdAt)}
                        {" · "}
                        {formatTime(message.createdAt)}
                    </span>
                </div>

                <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
                        isAdmin
                            ? "rounded-tr-sm bg-indigo-500 text-white"
                            : "theme-surface-secondary theme-text rounded-tl-sm"
                    }`}
                >
                    {message.message}
                </div>

                {message.attachments &&
                    message.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {message.attachments.map((file, index) => (
                                <div
                                    key={index}
                                    className="theme-surface-secondary theme-text-secondary rounded-lg px-3 py-2 text-xs"
                                >
                                    {file}
                                </div>
                            ))}
                        </div>
                    )}
            </div>
        </motion.div>
    );
}
