"use client";

import { motion } from "framer-motion";
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { Users } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function UsersChart() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const persianMonths = [
        "فروردین",
        "اردیبهشت",
        "خرداد",
        "تیر",
        "مرداد",
        "شهریور",
        "مهر",
        "آبان",
        "آذر",
        "دی",
        "بهمن",
        "اسفند",
    ];

    const englishMonths = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];

    const users = [80, 120, 160, 190, 240, 290, 330, 390, 450, 510, 580, 670];

    const data = users.map((count, index) => ({
        month: isPersian ? persianMonths[index] : englishMonths[index],
        users: count,
    }));

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const axisColor = "var(--text-muted)";
    const gridColor = "var(--border)";
    const surfaceColor = "var(--surface)";
    const textColor = "var(--text-primary)";
    const secondaryTextColor = "var(--text-secondary)";

    const fontFamily = isPersian
        ? "var(--font-vazirmatn)"
        : "var(--font-inter)";

    return (
        <motion.section
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="theme-card rounded-3xl p-5 lg:p-6"
        >
            <div className="mb-8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">
                        <Users size={21} />
                    </div>

                    <div>
                        <h3 className="font-bold theme-text">
                            {isPersian ? "رشد کاربران" : "User Growth"}
                        </h3>

                        <p className="mt-1 text-xs theme-text-muted">
                            {isPersian
                                ? "تعداد کاربران جدید در هر ماه"
                                : "Number of new users each month"}
                        </p>
                    </div>
                </div>

                <span className="rounded-xl border theme-border theme-surface-secondary px-3 py-2 text-xs theme-text-secondary">
                    {isPersian ? "کاربران جدید" : "New Users"}
                </span>
            </div>

            <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="usersGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#06b6d4"
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#06b6d4"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={gridColor}
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            reversed={isPersian}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily,
                            }}
                            dy={12}
                        />

                        <YAxis
                            orientation={isPersian ? "right" : "left"}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily,
                            }}
                            tickFormatter={(value) => formatNumber(value)}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: surfaceColor,
                                border: "1px solid var(--border)",
                                borderRadius: "14px",
                                color: textColor,
                                direction,
                                fontFamily,
                                fontSize: "12px",
                                boxShadow: "var(--card-shadow, none)",
                            }}
                            labelStyle={{
                                color: secondaryTextColor,
                                marginBottom: "4px",
                            }}
                            itemStyle={{
                                color: textColor,
                            }}
                            formatter={(value) => [
                                `${formatNumber(Number(value))} ${
                                    isPersian ? "کاربر" : "Users"
                                }`,
                                isPersian ? "کاربران جدید" : "New Users",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="users"
                            stroke="#06b6d4"
                            strokeWidth={3}
                            fill="url(#usersGradient)"
                            activeDot={{
                                r: 6,
                                fill: "#06b6d4",
                                stroke: surfaceColor,
                                strokeWidth: 3,
                            }}
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.section>
    );
}