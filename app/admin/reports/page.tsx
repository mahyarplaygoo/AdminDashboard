"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Download,
    CalendarDays,
    RefreshCw,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

import ReportsSummary from "@/components/admin/reports/ReportsSummary";
import OrdersChart from "@/components/admin/reports/OrdersChart";
import RevenueChart from "@/components/admin/reports/RevenueChart";
import UsersChart from "@/components/admin/reports/UsersChart";
import TopProducts from "@/components/admin/reports/TopProducts";

export default function ReportsPage() {
    const { t } = useI18n();

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center"
            >
                <div>
                    <div
                        className="mb-3 flex items-center gap-2"
                        style={{ color: "var(--primary)" }}
                    >
                        <BarChart3 size={18} />
                        <span className="text-xs font-bold">
                            {t("analyticsCenter")}
                        </span>
                    </div>

                    <h1 className="text-2xl font-black theme-text lg:text-3xl">
                        {t("reportsTitle")}
                    </h1>

                    <p className="mt-2 text-sm theme-text-muted">
                        {t("reportsDescription")}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button className="theme-surface-secondary theme-border flex items-center gap-2 rounded-xl border px-4 py-3 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)]">
                        <CalendarDays size={17} />
                        {t("currentYear")}
                    </button>

                    <button
                        onClick={() => window.location.reload()}
                        className="theme-surface-secondary theme-border flex items-center gap-2 rounded-xl border px-4 py-3 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)]"
                    >
                        <RefreshCw size={17} />
                        {t("refresh")}
                    </button>

                    <button
                        className="theme-primary-button flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition"
                        style={{
                            boxShadow: "0 8px 24px var(--primary-soft)",
                        }}
                    >
                        <Download size={17} />
                        {t("downloadReport")}
                    </button>
                </div>
            </motion.div>

            <ReportsSummary />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <RevenueChart />
                <OrdersChart />
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <UsersChart />
                <TopProducts />
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="theme-card flex flex-col justify-between gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center"
                style={{
                    borderColor: "var(--primary-soft)",
                    background: "var(--primary-soft)",
                }}
            >
                <div>
                    <h3 className="font-bold theme-text">
                        {t("storePerformance")}
                    </h3>

                    <p className="mt-1 text-xs leading-6 theme-text-muted">
                        {t("reportsDisclaimer")}
                    </p>
                </div>

                <div
                    className="whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold"
                    style={{
                        borderColor: "var(--primary-soft)",
                        background: "var(--surface)",
                        color: "var(--primary)",
                    }}
                >
                    {t("currentYearReport")}
                </div>
            </motion.div>
        </div>
    );
}