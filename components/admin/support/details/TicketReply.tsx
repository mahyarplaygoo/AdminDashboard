
"use client";

import { useState } from "react";

import { Send, Paperclip } from "lucide-react";

interface Props {
    isPersian: boolean;
    disabled: boolean;
    onSend: (message: string) => void;
}

export default function TicketReply({
    isPersian,
    disabled,
    onSend,
}: Props) {
    const [message, setMessage] = useState("");

    const handleSend = () => {
        if (!message.trim() || disabled) return;

        onSend(message.trim());
        setMessage("");
    };

    return (
        <div className="border-t theme-border p-5 md:p-6">
            {disabled ? (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-500">
                    {isPersian
                        ? "این تیکت بسته شده است. برای ارسال پاسخ ابتدا آن را بازگشایی کنید."
                        : "This ticket is closed. Reopen it before sending a reply."}
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="relative">
                        <textarea
                            value={message}
                            onChange={(event) =>
                                setMessage(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (
                                    event.key === "Enter" &&
                                    !event.shiftKey
                                ) {
                                    event.preventDefault();
                                    handleSend();
                                }
                            }}
                            rows={4}
                            placeholder={
                                isPersian
                                    ? "پاسخ خود را بنویسید..."
                                    : "Write your reply..."
                            }
                            className="theme-input theme-border theme-text w-full resize-none rounded-2xl border p-4 text-sm leading-7 outline-none transition placeholder:text-[var(--text-muted)] focus:border-indigo-500"
                        />

                        <button
                            type="button"
                            disabled
                            title={
                                isPersian
                                    ? "آپلود فایل در نسخه بعدی"
                                    : "File upload coming soon"
                            }
                            className="theme-text-muted absolute bottom-4 left-4 cursor-not-allowed opacity-50"
                        >
                            <Paperclip size={19} />
                        </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="theme-text-muted text-xs">
                            {isPersian
                                ? "برای ارسال سریع Enter را بزنید."
                                : "Press Enter to send. Shift + Enter for a new line."}
                        </span>

                        <button
                            type="button"
                            onClick={handleSend}
                            disabled={!message.trim()}
                            className="flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Send size={16} />

                            {isPersian
                                ? "ارسال پاسخ"
                                : "Send Reply"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
