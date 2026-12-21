"use client";

import { useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Home,
    MoveLeft,
    Search,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
    const { language, direction } = useI18n();

    const isRTL = direction === "rtl";
    const isPersian = language === "fa";
    const shouldReduceMotion = useReducedMotion();

    useLayoutEffect(() => {
        const savedTheme = localStorage.getItem("admin-theme");

        document.documentElement.classList.toggle(
            "light",
            savedTheme === "light"
        );
    }, []);

    useEffect(() => {
        document.title = isPersian
            ? "صفحه پیدا نشد | 404"
            : "Page Not Found | 404";
    }, [isPersian]);

    const content = {
        badge: isPersian ? "خطای ۴۰۴" : "ERROR 404",
        title: isPersian
            ? "اینجا چیزی پیدا نشد!"
            : "Oops! Page not found.",
        description: isPersian
            ? "به نظر می‌رسد صفحه‌ای که دنبالش هستید وجود ندارد یا به آدرس دیگری منتقل شده است."
            : "The page you're looking for doesn't exist or may have been moved to another location.",
        home: isPersian ? "بازگشت به صفحه اصلی" : "Back to Main page",
        back: isPersian ? "صفحه قبلی" : "Go Back",
        footer: isPersian
            ? "نگران نباشید، همیشه راهی برای برگشت وجود دارد."
            : "Don't worry, there's always a way back.",
    };

    const transition = shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.6, ease: "easeOut" as const };

    return (
        <main
            dir={direction}
            lang={language}
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-5 py-16 text-[var(--foreground)] transition-colors duration-300"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/[0.07] blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                    }}
                />

                <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full border border-[var(--foreground)]/[0.06]" />
                <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full border border-[var(--foreground)]/[0.06]" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
                {/* 404 Number */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={transition}
                    className="relative mb-8 select-none"
                >
                    <motion.div
                        animate={
                            shouldReduceMotion
                                ? undefined
                                : { y: [0, -9, 0] }
                        }
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="text-[clamp(120px,25vw,230px)] font-black leading-none tracking-[-0.09em] text-transparent"
                        style={{
                            WebkitTextStroke:
                                "1.5px var(--foreground)",
                            opacity: 0.12,
                        }}
                    >
                        404
                    </motion.div>


                </motion.div>

                {/* Badge */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.5 }}
                    className="mb-5 flex justify-center"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/[0.07] px-4 py-2 text-xs font-bold tracking-wider text-indigo-500">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" />
                        {content.badge}
                    </span>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18, duration: 0.5 }}
                    className="mb-4 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl"
                >
                    {content.title}
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="mx-auto mb-9 max-w-lg text-sm leading-8 text-[var(--foreground)]/55 sm:text-base"
                >
                    {content.description}
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.32, duration: 0.5 }}
                    className="flex flex-col items-center justify-center gap-3 sm:flex-row"
                >
                    <Link
                        href="/admin"
                        className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-600/25 active:translate-y-0"
                    >
                        <Home size={17} />
                        {content.home}
                        <ArrowUpRight
                            size={16}
                            className={`transition-transform duration-300 group-hover:-translate-y-0.5 ${
                                isRTL
                                    ? "group-hover:-translate-x-0.5"
                                    : "group-hover:translate-x-0.5"
                            }`}
                        />
                    </Link>

                  
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="mt-16 flex items-center justify-center gap-3 text-xs text-[var(--foreground)]/35"
                >
                    <span className="h-px w-8 bg-[var(--foreground)]/15" />
                    {content.footer}
                    <span className="h-px w-8 bg-[var(--foreground)]/15" />
                </motion.div>
            </div>
        </main>
    );
}