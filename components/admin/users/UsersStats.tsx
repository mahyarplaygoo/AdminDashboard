"use client";

import { motion } from "framer-motion";
import {
    Users,
    UserCheck,
    UserX,
    ShieldCheck,
    TrendingUp,
    TrendingDown,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { UsersStatsData } from "@/types/user";

interface UsersStatsProps {
    stats: UsersStatsData;
}

export default function UsersStats({ stats }: UsersStatsProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const cards = [
        {
            title: isPersian ? "کل کاربران" : "Total Users",
            value: stats.total,
            icon: Users,
            color: "primary",
            description: isPersian
                ? "مجموع حساب‌های ثبت‌شده"
                : "Total registered accounts",
            trend: "+12.5%",
            positive: true,
        },
        {
            title: isPersian ? "کاربران فعال" : "Active Users",
            value: stats.active,
            icon: UserCheck,
            color: "emerald",
            description: isPersian
                ? "حساب‌های فعال سیستم"
                : "Active system accounts",
            trend: "+8.2%",
            positive: true,
        },
        {
            title: isPersian ? "کاربران مسدود" : "Blocked Users",
            value: stats.blocked,
            icon: UserX,
            color: "rose",
            description: isPersian
                ? "حساب‌های محدودشده"
                : "Restricted accounts",
            trend: "-2.4%",
            positive: false,
        },
        {
            title: isPersian ? "مدیران سیستم" : "System Admins",
            value: stats.admins,
            icon: ShieldCheck,
            color: "amber",
            description: isPersian
                ? "دارای دسترسی مدیریتی"
                : "Users with admin access",
            trend: "+1.2%",
            positive: true,
        },
    ];

    const colorStyles: Record<
        string,
        {
            icon: string;
            badge: string;
            style?: React.CSSProperties;
            hoverStyle?: React.CSSProperties;
        }
    > = {
        primary: {
            icon: "",
            badge: "",
            style: {
                background: "var(--primary-soft)",
                color: "var(--primary)",
            },
        },
        emerald: {
            icon: "bg-emerald-500/10 text-emerald-500",
            badge: "bg-emerald-500/10 text-emerald-500",
        },
        rose: {
            icon: "bg-rose-500/10 text-rose-500",
            badge: "bg-rose-500/10 text-rose-500",
        },
        amber: {
            icon: "bg-amber-500/10 text-amber-500",
            badge: "bg-amber-500/10 text-amber-500",
        },
    };

    return (
        <div
            dir={direction}
            className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {cards.map((card, index) => {
                const Icon = card.icon;
                const styles = colorStyles[card.color];
                const isPrimary = card.color === "primary";

                return (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.45,
                            delay: index * 0.1,
                        }}
                        whileHover={{ y: -5 }}
                        className={`theme-card group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:shadow-xl ${
                            isPrimary
                                ? "hover:border-[var(--primary)]"
                                : card.color === "emerald"
                                  ? "hover:border-emerald-500/30"
                                  : card.color === "rose"
                                    ? "hover:border-rose-500/30"
                                    : "hover:border-amber-500/30"
                        }`}
                        style={
                            isPrimary
                                ? {
                                      boxShadow: "var(--card-shadow)",
                                  }
                                : undefined
                        }
                    >
                        <div
                            className="pointer-events-none absolute -left-12 -top-12 h-32 w-32 rounded-full blur-3xl transition-all duration-500"
                            style={
                                isPrimary
                                    ? {
                                          background: "var(--primary-soft)",
                                      }
                                    : {
                                          background:
                                              card.color === "emerald"
                                                  ? "rgba(16,185,129,0.07)"
                                                  : card.color === "rose"
                                                    ? "rgba(244,63,94,0.07)"
                                                    : "rgba(245,158,11,0.07)",
                                      }
                            }
                        />

                        <div className="relative flex items-start justify-between">
                            <div>
                                <p className="mb-3 text-sm theme-text-secondary">
                                    {card.title}
                                </p>

                                <motion.h3
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: index * 0.1 + 0.2 }}
                                    className="text-3xl font-bold tracking-tight theme-text"
                                >
                                    {formatNumber(card.value)}
                                </motion.h3>
                            </div>

                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                                    isPrimary ? "" : styles.icon
                                }`}
                                style={styles.style}
                            >
                                <Icon size={23} />
                            </div>
                        </div>

                        <div className="relative mt-6 flex items-center justify-between gap-2 border-t theme-border pt-4">
                            <span className="text-xs theme-text-muted">
                                {card.description}
                            </span>

                            <div
                                className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold ${
                                    isPrimary
                                        ? ""
                                        : styles.badge
                                }`}
                                style={
                                    isPrimary
                                        ? {
                                              background: "var(--primary-soft)",
                                              color: "var(--primary)",
                                          }
                                        : undefined
                                }
                            >
                                {card.positive ? (
                                    <TrendingUp size={13} />
                                ) : (
                                    <TrendingDown size={13} />
                                )}

                                <span dir="ltr">{card.trend}</span>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}