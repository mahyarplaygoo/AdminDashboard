"use client";

import { useMemo, useState } from "react";

import { useI18n } from "@/i18n/I18nProvider";

import SupportHeader from "@/components/admin/support/SupportHeader";
import SupportStats from "@/components/admin/support/SupportStats";
import SupportFilters from "@/components/admin/support/SupportFilters";
import SupportTable from "@/components/admin/support/SupportTable";

import { tickets, supportStats } from "@/data/support";

import type { TicketFilters } from "@/types/support";

export default function SupportPage() {
    const { language } = useI18n();

    const isPersian = language === "fa";

    const [filters, setFilters] = useState<TicketFilters>({
        search: "",
        status: "all",
        priority: "all",
        category: "all",
    });

    const filteredTickets = useMemo(() => {
        return tickets.filter((ticket) => {
            const search = filters.search.trim().toLowerCase();

            const matchesSearch =
                !search ||
                ticket.id.toLowerCase().includes(search) ||
                ticket.subject.toLowerCase().includes(search) ||
                ticket.user.name.toLowerCase().includes(search) ||
                ticket.user.email.toLowerCase().includes(search);

            const matchesStatus =
                filters.status === "all" ||
                ticket.status === filters.status;

            const matchesPriority =
                filters.priority === "all" ||
                ticket.priority === filters.priority;

            const matchesCategory =
                filters.category === "all" ||
                ticket.category === filters.category;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority &&
                matchesCategory
            );
        });
    }, [filters]);

    const exportTickets = () => {
        const headers = [
            "Ticket ID",
            "Subject",
            "User",
            "Email",
            "Category",
            "Priority",
            "Status",
            "Messages",
        ];

        const rows = filteredTickets.map((ticket) => [
            ticket.id,
            ticket.subject,
            ticket.user.name,
            ticket.user.email,
            ticket.category,
            ticket.priority,
            ticket.status,
            ticket.messagesCount,
        ]);

        const csvContent = [
            headers,
            ...rows,
        ]
            .map((row) =>
                row
                    .map((value) => `"${String(value).replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "support-tickets.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="mx-auto w-full max-w-[1600px]">
            <SupportHeader
                isPersian={isPersian}
                onExport={exportTickets}
            />

            <SupportStats
                stats={supportStats}
                isPersian={isPersian}
            />

            <SupportFilters
                filters={filters}
                onChange={setFilters}
                isPersian={isPersian}
            />

            <SupportTable
                tickets={filteredTickets}
                isPersian={isPersian}
            />
        </div>
    );
}