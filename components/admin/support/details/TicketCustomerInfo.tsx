
"use client";

import { User } from "lucide-react";

import type { TicketUser } from "@/types/support";

interface Props {
    user: TicketUser;
    isPersian: boolean;
}

export default function TicketCustomerInfo({
    user,
    isPersian,
}: Props) {
    return (
        <div className="theme-card rounded-3xl p-5">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="theme-text font-bold">
                    {isPersian
                        ? "اطلاعات کاربر"
                        : "Customer Information"}
                </h3>

                <User size={19} className="theme-text-muted" />
            </div>

            <div className="flex items-center gap-3">
                {user.avatar ? (
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-12 w-12 rounded-2xl object-cover"
                    />
                ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-lg font-bold text-indigo-500">
                        {user.name.charAt(0)}
                    </div>
                )}

                <div className="min-w-0">
                    <p className="theme-text truncate font-semibold">
                        {user.name}
                    </p>

                    <p className="theme-text-muted mt-1 truncate text-xs">
                        {user.email}
                    </p>
                </div>
            </div>

            <div className="mt-5 border-t theme-border pt-4">
                <div className="flex items-center justify-between">
                    <span className="theme-text-muted text-xs">
                        {isPersian ? "شناسه کاربر" : "User ID"}
                    </span>

                    <span className="theme-text text-sm font-semibold">
                        #{user.id}
                    </span>
                </div>
            </div>
        </div>
    );
}
