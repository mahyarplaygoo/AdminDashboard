"use client";

import { motion } from "framer-motion";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

import { Users } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const data = [
    { month: { fa: "فروردین", en: "Jan" }, users: 120 },
    { month: { fa: "اردیبهشت", en: "Feb" }, users: 180 },
    { month: { fa: "خرداد", en: "Mar" }, users: 150 },
    { month: { fa: "تیر", en: "Apr" }, users: 240 },
    { month: { fa: "مرداد", en: "May" }, users: 210 },
    { month: { fa: "شهریور", en: "Jun" }, users: 310 },
];

export default function UsersChart() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";
    const isRTL = direction === "rtl";

    const chartData = data.map((item) => ({
        month: item.month[language],
        users: item.users,
    }));

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const axisColor = "var(--text-muted)";
    const gridColor = "var(--border)";
    const primaryColor = "var(--primary)";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="theme-card rounded-[26px] p-5 transition-all duration-300 md:p-7"
        >
            {/* Header */}
            <div className="flex items-center gap-3">
                <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300"
                    style={{
                        background: "var(--primary-soft)",
                        color: primaryColor,
                        borderColor: "var(--primary-border, var(--border))",
                        boxShadow: "0 0 20px var(--primary-soft)",
                    }}
                >
                    <Users size={20} />
                </div>

                <div>
                    <h3 className="text-sm font-bold theme-text">
                        {isPersian ? "رشد کاربران" : "User Growth"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "ثبت‌نام کاربران در ماه‌های اخیر"
                            : "User registrations over recent months"}
                    </p>
                </div>
            </div>

            {/* Chart */}
            <div className="mt-8 h-[280px]" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{
                            top: 5,
                            right: 10,
                            left: 0,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid
                            stroke={gridColor}
                            strokeOpacity={0.7}
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 10,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            reversed={isRTL}
                        />

                        <YAxis
                            orientation={isRTL ? "right" : "left"}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            tickFormatter={(value) =>
                                formatNumber(Number(value))
                            }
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
                            formatter={(value) => [
                                formatNumber(Number(value)),
                                isPersian ? "کاربر" : "Users",
                            ]}
                            labelStyle={{
                                color: "var(--text-secondary)",
                                marginBottom: "5px",
                            }}
                            cursor={{
                                fill: "var(--surface-hover)",
                                opacity: 0.5,
                            }}
                        />

                        <Bar
                            dataKey="users"
                            name={isPersian ? "کاربران" : "Users"}
                            fill={primaryColor}
                            radius={[7, 7, 0, 0]}
                            maxBarSize={35}
                            animationDuration={900}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </motion.div>
    );
}