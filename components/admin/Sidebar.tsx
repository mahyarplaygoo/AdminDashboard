"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

import {
    LayoutDashboard,
    Users,
    Package,
    ShoppingCart,
    ChartNoAxesCombined,
    Settings,
    PanelLeftClose,
    PanelLeftOpen,
    ShieldCheck,
    Headphones,
    LogOut,
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { initialOrders } from "@/data/order";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    mobileOpen: boolean;
    setMobileOpen: (value: boolean) => void;
}

interface NavItem {
    key:
        | "dashboard"
        | "users"
        | "products"
        | "orders"
        | "reports"
        | "settings"
        | "support";
    icon: LucideIcon;
    href: string;
    badge?: string;
}

const menuItems: NavItem[] = [
    {
        key: "dashboard",
        icon: LayoutDashboard,
        href: "/admin",
    },
    {
        key: "users",
        icon: Users,
        href: "/admin/users",
    },
    {
        key: "products",
        icon: Package,
        href: "/admin/products",
    },
    {
        key: "orders",
        icon: ShoppingCart,
        href: "/admin/orders",
    },
    {
        key: "reports",
        icon: ChartNoAxesCombined,
        href: "/admin/reports",
    },
];

const systemItems: NavItem[] = [
    {
        key: "settings",
        icon: Settings,
        href: "/admin/settings",
    },
    {
        key: "support",
        icon: Headphones,
        href: "/admin/support",
    },
];

export default function Sidebar({
    collapsed,
    setCollapsed,
    mobileOpen,
    setMobileOpen,
}: SidebarProps) {
    const pathname = usePathname();

    const {
        language,
        direction,
        t,
    } = useI18n();

    const isRTL = direction === "rtl";

    const orderCount = initialOrders.length;

    const isActive = (href: string) => {
        if (href === "/admin") {
            return pathname === "/admin";
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const renderItem = (item: NavItem, index: number) => {
        const Icon = item.icon;
        const active = isActive(item.href);

        const badge =
            item.key === "orders"
                ? orderCount
                : item.badge;

        return (
            <motion.div
                key={item.href}
                initial={{
                    opacity: 0,
                    x: isRTL ? 10 : -10,
                }}
                animate={{
                    opacity: 1,
                    x: 0,
                }}
                transition={{
                    duration: 0.2,
                    delay: index * 0.035,
                }}
            >
                <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? t(item.key) : undefined}
                    style={
                        active
                            ? {
                                backgroundColor: "var(--primary-soft)",
                                color: "var(--primary)",
                                boxShadow:
                                    "inset 0 0 20px color-mix(in srgb, var(--primary) 7%, transparent)",
                            }
                            : undefined
                    }
                    className={`
                        group relative flex min-h-10 items-center
                        overflow-hidden rounded-xl border
                        transition-all duration-300
                        ${
                            collapsed
                                ? "justify-center px-0"
                                : "justify-start gap-3 px-3"
                        }
                        py-2.5
                        ${
                            active
                                ? "border-[var(--primary)]/20 font-semibold"
                                : "theme-border border-transparent theme-text-secondary hover:border-[var(--primary)]/15 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                        }
                    `}
                >
                    {/* Active Background Glow */}
                    {active && (
                        <motion.div
                            layoutId="sidebar-active-glow"
                            className="pointer-events-none absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 12%, transparent))",
                            }}
                        />
                    )}

                    {/* Active Indicator */}
                    {active && (
                        <motion.div
                            layoutId="sidebar-active"
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                            }}
                            className={`
                                absolute top-1.5 h-7 w-1 rounded-full
                                shadow-[0_0_12px_var(--primary)]
                                ${isRTL ? "right-0" : "left-0"}
                            `}
                            style={{
                                backgroundColor: "var(--primary)",
                            }}
                        />
                    )}

                    {/* Hover Glow */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                            background:
                                "radial-gradient(circle at center, color-mix(in srgb, var(--primary) 12%, transparent), transparent 75%)",
                        }}
                    />

                    {/* Icon */}
                    <motion.div
                        whileHover={{ scale: 1.12 }}
                        transition={{ duration: 0.15 }}
                        className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center"
                    >
                        <Icon
                            size={20}
                            className="transition-colors duration-200"
                        />
                    </motion.div>

                    {/* Label */}
                    <AnimatePresence mode="wait">
                        {!collapsed && (
                            <motion.span
                                initial={{
                                    opacity: 0,
                                    x: isRTL ? 8 : -8,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: isRTL ? 8 : -8,
                                }}
                                transition={{ duration: 0.15 }}
                                className="relative z-10 flex-1 whitespace-nowrap text-sm font-medium"
                            >
                                {t(item.key)}
                            </motion.span>
                        )}
                    </AnimatePresence>

                    {/* Dynamic Badge */}
                    {!collapsed && badge !== undefined && (
                        <span
                            className="relative z-10 rounded-lg border px-2 py-1 text-[10px] font-bold"
                            style={{
                                color: "var(--primary)",
                                backgroundColor: "var(--primary-soft)",
                                borderColor:
                                    "color-mix(in srgb, var(--primary) 20%, transparent)",
                            }}
                        >
                            {badge}
                        </span>
                    )}

                    {/* Active Arrow */}
                    {!collapsed && active && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.7,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            className="relative z-10"
                        >
                            {isRTL ? (
                                <ChevronLeft
                                    size={15}
                                    style={{
                                        color: "var(--primary)",
                                    }}
                                />
                            ) : (
                                <ChevronRight
                                    size={15}
                                    style={{
                                        color: "var(--primary)",
                                    }}
                                />
                            )}
                        </motion.div>
                    )}
                </Link>
            </motion.div>
        );
    };

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setMobileOpen(false)}
                        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                className={`
                    fixed top-0 z-[70]
                    isolate flex h-dvh w-[280px] flex-col
                    overflow-hidden
                    theme-text theme-card
                    p-4 shadow-xl
                    transition-[transform,width,background-color] duration-300
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    lg:w-[var(--sidebar-width)]
                    ${isRTL ? "right-0 border-l" : "left-0 border-r"}
                    theme-border
                    ${
                        mobileOpen
                            ? "translate-x-0"
                            : isRTL
                                ? "translate-x-full lg:translate-x-0"
                                : "-translate-x-full lg:translate-x-0"
                    }
                `}
                dir={direction}
            >
                {/* Top Corner Glow */}
                <div
                    className="pointer-events-none absolute -right-28 -top-32 -z-10 h-80 w-80 rounded-full blur-[90px]"
                    style={{
                        background:
                            "color-mix(in srgb, var(--primary) 22%, transparent)",
                    }}
                />

                {/* Bottom Corner Glow */}
                <div
                    className="pointer-events-none absolute -bottom-36 -left-32 -z-10 h-80 w-80 rounded-full blur-[100px]"
                    style={{
                        background:
                            "color-mix(in srgb, var(--secondary) 15%, transparent)",
                    }}
                />

                {/* Subtle Theme Line */}
                <div
                    className="pointer-events-none absolute left-0 right-0 top-0 h-px"
                    style={{
                        background:
                            "linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent)",
                    }}
                />

                {/* Logo */}
                <div className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b theme-border pb-4">
                    <AnimatePresence mode="wait">
                        {!collapsed && (
                            <motion.div
                                key="logo"
                                initial={{
                                    opacity: 0,
                                    x: isRTL ? 12 : -12,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: isRTL ? 12 : -12,
                                }}
                                className="flex items-center gap-3"
                            >
                                <motion.div
                                    whileHover={{
                                        rotate: 8,
                                        scale: 1.08,
                                    }}
                                    className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl text-white"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, var(--primary), var(--secondary))",
                                        boxShadow:
                                            "0 8px 25px color-mix(in srgb, var(--primary) 35%, transparent)",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent" />

                                    <ShieldCheck
                                        size={23}
                                        className="relative z-10"
                                    />
                                </motion.div>

                                <div>
                                    <h1 className="text-lg font-black theme-text">
                                        Admin
                                        <span
                                            style={{
                                                color: "var(--primary)",
                                            }}
                                        >
                                            Panel
                                        </span>
                                    </h1>

                                    <p className="text-[10px] tracking-wider theme-text-muted">
                                        MANAGEMENT SYSTEM
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Desktop Collapse */}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        aria-label={
                            language === "fa"
                                ? "تغییر وضعیت سایدبار"
                                : "Toggle sidebar"
                        }
                        className="hidden rounded-xl border theme-border theme-surface-secondary p-2 theme-text-secondary transition-all duration-200 hover:text-white lg:block"
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor =
                                "var(--primary)";
                            e.currentTarget.style.borderColor =
                                "var(--primary)";
                            e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "";
                            e.currentTarget.style.borderColor = "";
                            e.currentTarget.style.color = "";
                        }}
                    >
                        {collapsed ? (
                            <PanelLeftOpen size={19} />
                        ) : (
                            <PanelLeftClose size={19} />
                        )}
                    </button>

                    {/* Mobile Close */}
                    <button
                        onClick={() => setMobileOpen(false)}
                        aria-label={
                            language === "fa"
                                ? "بستن منو"
                                : "Close menu"
                        }
                        className="rounded-xl border theme-border theme-surface-secondary p-2 theme-text-secondary transition hover:bg-red-500/10 hover:text-red-500 lg:hidden"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Profile */}
                <div
                    className={`
                        relative z-10 mt-4 flex shrink-0 items-center
                        overflow-hidden rounded-2xl border p-3
                        ${
                            collapsed
                                ? "justify-center"
                                : "justify-start gap-3"
                        }
                    `}
                    style={{
                        borderColor:
                            "color-mix(in srgb, var(--primary) 18%, var(--border))",
                        background:
                            "linear-gradient(120deg, var(--surface-secondary), color-mix(in srgb, var(--primary) 5%, var(--surface)))",
                    }}
                >
                    <div
                        className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full blur-2xl"
                        style={{
                            background:
                                "color-mix(in srgb, var(--primary) 18%, transparent)",
                        }}
                    />

                    <div
                        className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl"
                        style={{
                            boxShadow:
                                "0 0 0 2px color-mix(in srgb, var(--primary) 35%, transparent)",
                        }}
                    >
                        <Image
                            src="/avatar.jpg"
                            alt="Administrator"
                            fill
                            priority
                            sizes="40px"
                            className="object-cover"
                        />
                    </div>

                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: isRTL ? 8 : -8,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: isRTL ? 8 : -8,
                                }}
                                className="relative z-10"
                            >
                                <p className="whitespace-nowrap text-sm font-bold theme-text">
                                    Administrator
                                </p>

                                <p className="mt-1 whitespace-nowrap text-xs theme-text-muted">
                                    {language === "fa"
                                        ? "مدیر سیستم"
                                        : "System Administrator"}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation - No Scroll */}
                <div className="relative z-10 mt-5 flex-1 min-h-0 overflow-hidden">
                    {!collapsed && (
                        <p className="mb-3 px-3 text-[10px] font-bold tracking-widest theme-text-muted">
                            {language === "fa"
                                ? "منوی اصلی"
                                : "MAIN MENU"}
                        </p>
                    )}

                    <nav className="space-y-1.5">
                        {menuItems.map((item, index) =>
                            renderItem(item, index)
                        )}
                    </nav>

                    {!collapsed && (
                        <p className="mb-3 mt-6 px-3 text-[10px] font-bold tracking-widest theme-text-muted">
                            {language === "fa"
                                ? "سیستم"
                                : "SYSTEM"}
                        </p>
                    )}

                    <div className="mt-3 space-y-1.5">
                        {systemItems.map((item, index) =>
                            renderItem(item, index)
                        )}
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="relative z-10 shrink-0 space-y-2 border-t theme-border pt-3">
                    {/* Logout */}
                    <button
                        className={`
                            group flex min-h-10 w-full items-center
                            rounded-xl py-2.5 theme-text-muted
                            transition hover:bg-red-500/10 hover:text-red-500
                            ${
                                collapsed
                                    ? "justify-center px-0"
                                    : "gap-3 px-3"
                            }
                        `}
                    >
                        <LogOut
                            size={20}
                            className="shrink-0 transition-transform group-hover:-translate-x-1"
                        />

                        {!collapsed && (
                            <span className="text-sm font-medium">
                                {language === "fa"
                                    ? "خروج از حساب"
                                    : "Logout"}
                            </span>
                        )}
                    </button>

                    {!collapsed && (
                        <p className="mt-2 text-center text-[10px] theme-text-muted">
                            ADMIN PANEL © 2026
                        </p>
                    )}
                </div>
            </motion.aside>
        </>
    );
}