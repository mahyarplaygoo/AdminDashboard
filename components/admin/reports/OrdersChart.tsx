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
import { ShoppingBag } from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function OrdersChart() {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const months = isPersian
        ? [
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
          ]
        : [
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

    const orders = [
        120, 180, 150, 240, 210, 310,
        280, 390, 350, 460, 420, 540,
    ];

    const data = months.map((month, index) => ({
        month,
        orders: orders[index],
    }));

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const totalOrders = orders.reduce((total, value) => total + value, 0);

    const axisColor = "var(--text-muted)";
    const gridColor = "var(--border)";
    const primaryColor = "var(--primary)";

    return (
        <motion.section
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="theme-card rounded-3xl p-5 lg:p-6"
        >
            {/* Header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] text-[var(--primary)]">
                        <ShoppingBag size={21} />
                    </div>

                    <div>
                        <h3 className="text-base font-bold theme-text">
                            {isPersian ? "آمار سفارشات" : "Orders Statistics"}
                        </h3>

                        <p className="mt-1 text-xs theme-text-muted">
                            {isPersian
                                ? "روند ثبت سفارش در طول سال"
                                : "Order registration trends throughout the year"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border theme-border theme-surface-secondary px-3 py-2">
                    <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: primaryColor }}
                    />

                    <span className="text-xs theme-text-secondary">
                        {isPersian ? "تعداد سفارشات" : "Number of Orders"}
                    </span>
                </div>
            </div>

            {/* Chart */}
            <div className="h-[300px] w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 5,
                            left: -20,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient
                                id="ordersGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor={primaryColor}
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="95%"
                                    stopColor={primaryColor}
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
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            dy={12}
                            reversed={isPersian}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                                fill: axisColor,
                                fontSize: 11,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                            }}
                            orientation={isPersian ? "right" : "left"}
                            tickFormatter={(value) => formatNumber(value)}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "var(--surface)",
                                border: "1px solid var(--border)",
                                borderRadius: "14px",
                                color: "var(--text-primary)",
                                direction,
                                fontFamily: isPersian
                                    ? "var(--font-vazirmatn)"
                                    : "var(--font-inter)",
                                fontSize: "12px",
                                boxShadow: "var(--card-shadow, none)",
                            }}
                            labelStyle={{
                                color: "var(--text-secondary)",
                                marginBottom: "5px",
                            }}
                            formatter={(value) => [
                                `${formatNumber(Number(value))} ${
                                    isPersian ? "سفارش" : "Orders"
                                }`,
                                isPersian ? "تعداد" : "Count",
                            ]}
                        />

                        <Area
                            type="monotone"
                            dataKey="orders"
                            stroke={primaryColor}
                            strokeWidth={3}
                            fill="url(#ordersGradient)"
                            activeDot={{
                                r: 6,
                                fill: primaryColor,
                                stroke: "var(--surface)",
                                strokeWidth: 3,
                            }}
                            animationDuration={1200}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-between border-t theme-border pt-5">
                <div>
                    <p className="text-xs theme-text-muted">
                        {isPersian
                            ? "مجموع سفارشات سال"
                            : "Total Annual Orders"}
                    </p>

                    <p className="mt-2 text-xl font-black theme-text">
                        {formatNumber(totalOrders)}
                    </p>
                </div>

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-500">
                    {isPersian ? "+۱۸.۵٪ رشد" : "+18.5% Growth"}
                </div>
            </div>
        </motion.section>
    );
}