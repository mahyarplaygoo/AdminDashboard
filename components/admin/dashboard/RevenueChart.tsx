"use client";

import { useState } from "react";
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

import { TrendingUp, Wallet } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const data = [
    { month: { fa: "فروردین", en: "Jan" }, revenue: 25, orders: 120 },
    { month: { fa: "اردیبهشت", en: "Feb" }, revenue: 38, orders: 180 },
    { month: { fa: "خرداد", en: "Mar" }, revenue: 32, orders: 150 },
    { month: { fa: "تیر", en: "Apr" }, revenue: 55, orders: 240 },
    { month: { fa: "مرداد", en: "May" }, revenue: 48, orders: 210 },
    { month: { fa: "شهریور", en: "Jun" }, revenue: 70, orders: 310 },
    { month: { fa: "مهر", en: "Jul" }, revenue: 62, orders: 280 },
    { month: { fa: "آبان", en: "Aug" }, revenue: 85, orders: 390 },
    { month: { fa: "آذر", en: "Sep" }, revenue: 76, orders: 350 },
    { month: { fa: "دی", en: "Oct" }, revenue: 95, orders: 450 },
    { month: { fa: "بهمن", en: "Nov" }, revenue: 88, orders: 420 },
    { month: { fa: "اسفند", en: "Dec" }, revenue: 115, orders: 520 },
];

type Period = "year" | "sixMonths" | "threeMonths";

export default function RevenueChart() {
    const { language, direction } = useI18n();

    const [period, setPeriod] = useState<Period>("year");

    const isRTL = direction === "rtl";
    const isPersian = language === "fa";

    const chartData = (
        period === "sixMonths"
            ? data.slice(-6)
            : period === "threeMonths"
                ? data.slice(-3)
                : data
    ).map((item) => ({
        ...item,
        month: item.month[language],
    }));

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const periods = [
        {
            value: "year",
            label: isPersian ? "سالانه" : "Yearly",
        },
        {
            value: "sixMonths",
            label: isPersian ? "شش ماه" : "6 Months",
        },
        {
            value: "threeMonths",
            label: isPersian ? "سه ماه" : "3 Months",
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="theme-card rounded-[26px] p-5 transition-all duration-300 md:p-7"
        >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <div
                            className="flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300"
                            style={{
                                background: "var(--primary-soft)",
                                color: "var(--primary)",
                                borderColor: "var(--border)",
                                boxShadow: "0 0 18px var(--primary-soft)",
                            }}
                        >
                            <Wallet size={19} />
                        </div>

                        <h3 className="font-bold theme-text">
                            {isPersian ? "تحلیل درآمد" : "Revenue Analytics"}
                        </h3>
                    </div>

                    <p className="mt-3 text-xs theme-text-muted">
                        {isPersian
                            ? "روند درآمد مجموعه در طول سال"
                            : "Business revenue trends throughout the year"}
                    </p>
                </div>

                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as Period)}
                    className="theme-input theme-border theme-text rounded-xl border px-4 py-2.5 text-xs outline-none transition-all duration-300 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-soft)]"
                >
                    {periods.map((item) => (
                        <option
                            key={item.value}
                            value={item.value}
                            className="theme-option"
                        >
                            {item.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Revenue Summary */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
                <div>
                    <h2 className="text-3xl font-black theme-text">
                        {formatNumber(85600000)}
                    </h2>

                    <p className="mt-2 text-xs theme-text-muted">
                        {isPersian
                            ? "مجموع درآمد (تومان)"
                            : "Total Revenue (Toman)"}
                    </p>
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-500">
                    <TrendingUp size={15} />
                    {formatNumber(18.4)}٪
                </div>
            </div>

            {/* Chart */}
            <div className="mt-8 h-[280px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={chartData}
                        margin={{
                            top: 10,
                            right: 10,
                            left: 0,
                            bottom: 5,
                        }}
                    >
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
                                    stopColor="var(--primary)"
                                    stopOpacity={0.4}
                                />

                                <stop
                                    offset="95%"
                                    stopColor="var(--primary)"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="var(--border)"
                            strokeOpacity={0.8}
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "var(--text-muted)",
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            dy={12}
                            reversed={isRTL}
                        />

                        <YAxis
                            orientation={isRTL ? "right" : "left"}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: "var(--text-muted)",
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                        />

                        <Tooltip
                            contentStyle={{
                                background: "var(--surface)",
                                border: "1px solid var(--border)",
                                borderRadius: "12px",
                                color: "var(--text-primary)",
                                direction,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                                boxShadow: "var(--card-shadow, none)",
                            }}
                            labelStyle={{
                                color: "var(--text-secondary)",
                                marginBottom: "5px",
                            }}
                            formatter={(value) => [
                                `${formatNumber(Number(value))} ${
                                    isPersian ? "میلیون تومان" : "Million Toman"
                                }`,
                                isPersian ? "درآمد" : "Revenue",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="var(--primary)"
                            strokeWidth={3}
                            fill="url(#revenueGradient)"
                            activeDot={{
                                r: 6,
                                fill: "var(--primary)",
                                stroke: "var(--surface)",
                                strokeWidth: 2,
                            }}
                            animationDuration={900}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}