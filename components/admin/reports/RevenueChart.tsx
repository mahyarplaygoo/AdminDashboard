"use client";

import { motion } from "framer-motion";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function RevenueChart() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const persianDates = [
        "۱ فروردین",
        "۵ فروردین",
        "۱۰ فروردین",
        "۱۵ فروردین",
        "۲۰ فروردین",
        "۲۵ فروردین",
        "۳۰ فروردین",
        "۵ اردیبهشت",
        "۱۰ اردیبهشت",
        "۱۵ اردیبهشت",
    ];

    const englishDates = [
        "Mar 21",
        "Mar 25",
        "Mar 30",
        "Apr 4",
        "Apr 9",
        "Apr 14",
        "Apr 19",
        "Apr 24",
        "Apr 29",
        "May 4",
    ];

    const revenues = [12, 18, 15, 28, 24, 38, 32, 48, 42, 58];

    const data = revenues.map((revenue, index) => ({
        name: isPersian ? persianDates[index] : englishDates[index],
        revenue,
    }));

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const axisColor = "var(--text-muted)";
    const gridColor = "var(--border)";
    const surfaceColor = "var(--surface)";
    const textColor = "var(--text-primary)";
    const secondaryTextColor = "var(--text-secondary)";

    return (
        <motion.div
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="theme-card rounded-2xl p-5 md:p-6"
        >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="text-lg font-bold theme-text">
                        {isPersian ? "نمودار درآمد" : "Revenue Chart"}
                    </h3>

                    <p className="mt-2 text-xs theme-text-muted">
                        {isPersian
                            ? "روند درآمد فروشگاه در طول زمان"
                            : "Store revenue trends over time"}
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-500">
                    <TrendingUp size={15} />

                    {isPersian ? "رشد درآمد" : "Revenue Growth"}
                </div>
            </div>

            <div className="h-[280px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="revenueGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#6366F1"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="#6366F1"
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
                            dataKey="name"
                            reversed={isPersian}
                            stroke={axisColor}
                            tick={{
                                fill: axisColor,
                                fontSize: 10,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            orientation={isPersian ? "right" : "left"}
                            stroke={axisColor}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) =>
                                `${formatNumber(value)}M`
                            }
                        />

                        <Tooltip
                            contentStyle={{
                                background: surfaceColor,
                                border: "1px solid var(--border)",
                                borderRadius: "12px",
                                color: textColor,
                                fontSize: "12px",
                                direction,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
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
                                    isPersian
                                        ? "میلیون تومان"
                                        : "Million Toman"
                                }`,
                                isPersian ? "درآمد" : "Revenue",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#6366F1"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            activeDot={{
                                r: 6,
                                fill: "#6366F1",
                                stroke: surfaceColor,
                                strokeWidth: 2,
                            }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}