"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, CalendarDays } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function WelcomeSection() {
    const { language, direction } = useI18n();

    const isRTL = direction === "rtl";

    const [date, setDate] = useState("");

    useEffect(() => {
        const formattedDate = new Intl.DateTimeFormat(
            language === "fa" ? "fa-IR" : "en-US",
            {
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        ).format(new Date());

        setDate(formattedDate);
    }, [language]);

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="
                group relative isolate overflow-hidden
                rounded-[28px] border
                p-7 md:p-9
                theme-card theme-text
                shadow-[var(--card-shadow,none)]
                transition-all duration-500
            "
            style={{
                borderColor:
                    "color-mix(in srgb, var(--primary) 25%, var(--border))",
                background: `
                    radial-gradient(
                        ellipse at top right,
                        color-mix(in srgb, var(--primary) 17%, transparent),
                        transparent 55%
                    ),
                    radial-gradient(
                        ellipse at bottom left,
                        color-mix(in srgb, var(--secondary) 13%, transparent),
                        transparent 50%
                    ),
                    var(--surface)
                `,
            }}
        >
            {/* Top Right Glow */}
            <div
                className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full blur-[100px] transition-all duration-700 group-hover:scale-125"
                style={{
                    background:
                        "color-mix(in srgb, var(--primary) 22%, transparent)",
                }}
            />

            {/* Bottom Left Glow */}
            <div
                className="pointer-events-none absolute -bottom-36 -left-24 -z-10 h-80 w-80 rounded-full blur-[110px] transition-all duration-700 group-hover:scale-125"
                style={{
                    background:
                        "color-mix(in srgb, var(--secondary) 18%, transparent)",
                }}
            />

            {/* Top Theme Line */}
            <div
                className="pointer-events-none absolute left-10 right-10 top-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent)",
                }}
            />

            {/* Decorative Circle */}
            <div
                className="pointer-events-none absolute -bottom-20 right-1/3 h-56 w-56 rounded-full border opacity-[0.07]"
                style={{
                    borderColor: "var(--primary)",
                }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">

                {/* Content */}
                <div>
                    {/* Badge */}
                    <div
                        className="
                            mb-5 inline-flex items-center gap-2
                            rounded-full border px-4 py-2
                            text-xs font-medium
                            transition-all duration-300
                        "
                        style={{
                            color: "var(--primary)",
                            backgroundColor: "var(--primary-soft)",
                            borderColor:
                                "color-mix(in srgb, var(--primary) 25%, transparent)",
                            boxShadow:
                                "0 0 25px color-mix(in srgb, var(--primary) 8%, transparent)",
                        }}
                    >
                        <Sparkles size={14} />

                        {language === "fa"
                            ? "پنل مدیریت هوشمند"
                            : "Smart Admin Dashboard"}
                    </div>

                    {/* Title */}
                    <h1 className="text-2xl font-black leading-relaxed theme-text md:text-3xl">
                        {language === "fa"
                            ? "سلام، مدیر عزیز! 👋"
                            : "Hello, Admin! 👋"}
                    </h1>

                    {/* Description */}
                    <p className="mt-3 max-w-lg text-sm leading-7 theme-text-secondary">
                        {language === "fa"
                            ? "به پنل مدیریت خوش آمدید. در اینجا می‌توانید عملکرد مجموعه، کاربران و سفارشات خود را به صورت یکپارچه مدیریت کنید."
                            : "Welcome to your admin dashboard. Here you can manage your business performance, users, and orders all in one place."}
                    </p>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">

                        {/* Primary Button */}
                        <motion.button
                            whileHover={{ scale: 1.04, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            className="
                                group/button relative flex items-center gap-2
                                overflow-hidden rounded-xl
                                px-5 py-3 text-xs font-bold text-white
                                transition-all duration-300
                            "
                            style={{
                                background:
                                    "linear-gradient(135deg, var(--primary), var(--secondary))",
                                boxShadow:
                                    "0 8px 25px color-mix(in srgb, var(--primary) 25%, transparent)",
                            }}
                        >
                            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/button:opacity-100" />

                            <span className="relative z-10">
                                {language === "fa"
                                    ? "مشاهده گزارشات"
                                    : "View Reports"}
                            </span>

                            <ArrowLeft
                                size={15}
                                className={`relative z-10 transition-transform duration-300 ${
                                    isRTL
                                        ? "group-hover/button:-translate-x-1"
                                        : "rotate-180 group-hover/button:translate-x-1"
                                }`}
                            />
                        </motion.button>

                        {/* Date */}
                        <div
                            className="
                                flex items-center gap-2 rounded-xl
                                border theme-surface-secondary
                                px-4 py-3 text-xs theme-text-secondary
                                transition-all duration-300
                            "
                            style={{
                                borderColor:
                                    "color-mix(in srgb, var(--primary) 15%, var(--border))",
                            }}
                        >
                            <CalendarDays
                                size={15}
                                style={{ color: "var(--primary)" }}
                            />

                            <span>{date}</span>
                        </div>
                    </div>
                </div>

                {/* Illustration */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    whileHover={{ scale: 1.04, rotate: 2 }}
                    className="relative hidden h-36 w-36 shrink-0 lg:block"
                >
                    {/* Outer Glow */}
                    <div
                        className="absolute -inset-4 rounded-[40px] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                        style={{
                            background:
                                "linear-gradient(135deg, var(--primary), var(--secondary))",
                        }}
                    />

                    {/* Image Container */}
                    <div
                        className="relative h-full w-full overflow-hidden rounded-[32px] border shadow-2xl"
                        style={{
                            borderColor:
                                "color-mix(in srgb, var(--primary) 35%, transparent)",
                            boxShadow:
                                "0 15px 40px color-mix(in srgb, var(--primary) 18%, transparent)",
                        }}
                    >
                        <Image
                            src="/person.jpg"
                            alt="Admin"
                            fill
                            priority
                            sizes="144px"
                            className="object-cover"
                        />

                        <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(to top, color-mix(in srgb, var(--primary) 35%, transparent), transparent 65%)",
                            }}
                        />

                        {/* Corner Accent */}
                        <div
                            className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full"
                            style={{
                                backgroundColor: "var(--primary)",
                                boxShadow:
                                    "0 0 15px var(--primary)",
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
}