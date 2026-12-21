"use client";

import { Suspense, useLayoutEffect, useState } from "react";

import Sidebar from "@/components/admin/Sidebar";
import Header from "@/components/admin/Header";

import { Menu } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const { language, direction, t } = useI18n();

    const isRTL = direction === "rtl";

    useLayoutEffect(() => {
        const savedTheme = localStorage.getItem("admin-theme");

        document.documentElement.classList.toggle(
            "light",
            savedTheme === "light"
        );
    }, []);

    return (
        <div
            dir={direction}
            lang={language}
            style={{
                "--sidebar-width": collapsed ? "88px" : "280px",
            } as React.CSSProperties}
            className="theme-bg theme-text min-h-screen overflow-x-clip transition-colors duration-300"
        >
            <Suspense fallback={<div className="fixed inset-y-0 right-0 w-72 theme-bg" />}>
                <Sidebar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    mobileOpen={mobileOpen}
                    setMobileOpen={setMobileOpen}
                />
            </Suspense>

            <main
                className={`
                    min-h-screen min-w-0
                    transition-[margin] duration-300
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${isRTL ? "lg:mr-[var(--sidebar-width)]" : "lg:ml-[var(--sidebar-width)]"}
                `}
            >
                {/* Mobile Header */}
                <div
                    className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b theme-border px-4 backdrop-blur-xl transition-colors duration-300 lg:hidden"
                    style={{
                        backgroundColor: "var(--header-bg)",
                    }}
                >
                    <button
                        onClick={() => setMobileOpen(true)}
                        aria-label={
                            language === "fa"
                                ? "باز کردن منو"
                                : "Open menu"
                        }
                        className="flex h-11 w-11 items-center justify-center rounded-xl border theme-border theme-surface-secondary theme-text-secondary transition hover:border-indigo-500/30 hover:bg-indigo-500 hover:text-white"
                    >
                        <Menu size={21} />
                    </button>

                    <div>
                        <h2 className="text-sm font-black">
                            Admin<span className="text-indigo-400">Panel</span>
                        </h2>

                        <p className="text-[10px] theme-text-muted">
                            {t("dashboard")}
                        </p>
                    </div>
                </div>

                {/* Desktop Header */}
                <div className="hidden lg:block">
                    <Header />
                </div>

                {/* Page Content */}
                <div className="w-full min-w-0 p-4 sm:p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}