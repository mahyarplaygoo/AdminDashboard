"use client";

import WelcomeSection from "@/components/admin/dashboard/WelcomeSection";
import StatsCards from "@/components/admin/dashboard/StatsCards";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import UsersChart from "@/components/admin/dashboard/UsersChart";
import RecentOrders from "@/components/admin/dashboard/RecentOrders";
import ActivityFeed from "@/components/admin/dashboard/ActivityFeed";

import { useI18n } from "@/i18n/I18nProvider";

export default function AdminPage() {
    const { t, language } = useI18n();

    return (
        <div className="space-y-7">

            <WelcomeSection />

            <section>
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-black text-white">
                            {t("overview")}
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            {t("performanceSummary")}
                        </p>
                    </div>

                    <span className="rounded-lg border border-emerald-500/10 bg-emerald-500/10 px-3 py-2 text-[10px] font-bold text-emerald-400">
                        ● {t("systemActive")}
                    </span>
                </div>

                <StatsCards />
            </section>

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <RevenueChart />
                <UsersChart />
            </section>

            <section className="grid grid-cols-1 gap-5 2xl:grid-cols-3">
                <div className="2xl:col-span-2">
                    <RecentOrders />
                </div>

                <ActivityFeed />
            </section>

        </div>
    );
}