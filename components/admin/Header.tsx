"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import {
    Search,
    Bell,
    ChevronDown,
    Settings,
    User,
    LogOut,
    Command,
    CalendarDays,
    X,
    Check,
    ShoppingBag,
    UserPlus,
    CreditCard,
    Languages,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

const notifications = [
    {
        id: 1,
        title: {
            fa: "سفارش جدید ثبت شد",
            en: "New order received",
        },
        description: {
            fa: "یک سفارش جدید دریافت کرده‌اید.",
            en: "You have received a new order.",
        },
        time: {
            fa: "۲ دقیقه پیش",
            en: "2 minutes ago",
        },
        icon: ShoppingBag,
    },
    {
        id: 2,
        title: {
            fa: "کاربر جدید",
            en: "New user",
        },
        description: {
            fa: "یک کاربر جدید در سایت ثبت‌نام کرد.",
            en: "A new user registered on your website.",
        },
        time: {
            fa: "۱۵ دقیقه پیش",
            en: "15 minutes ago",
        },
        icon: UserPlus,
    },
    {
        id: 3,
        title: {
            fa: "پرداخت جدید",
            en: "New payment",
        },
        description: {
            fa: "پرداخت سفارش با موفقیت انجام شد.",
            en: "An order payment was completed successfully.",
        },
        time: {
            fa: "۳۰ دقیقه پیش",
            en: "30 minutes ago",
        },
        icon: CreditCard,
    },
];

export default function Header() {
    const { language, direction, setLanguage } = useI18n();

    const isPersian = language === "fa";

    const [search, setSearch] = useState("");
    const [notificationOpen, setNotificationOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [mobileSearch, setMobileSearch] = useState(false);

    const [currentDate, setCurrentDate] = useState<Date | null>(null);

    useEffect(() => {
        setCurrentDate(new Date());
    }, []);

    const date = currentDate
        ? new Intl.DateTimeFormat(
              isPersian ? "fa-IR" : "en-US",
              {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
              }
          ).format(currentDate)
        : "";

    const toggleLanguage = () => {
        setLanguage(isPersian ? "en" : "fa");
        setNotificationOpen(false);
        setProfileOpen(false);
    };

    return (
        <header
            dir={direction}
            className="
                group/header sticky top-0 z-40 isolate w-full
                overflow-visible border-b
                px-4 py-4 sm:px-6 lg:px-8
                theme-border
                backdrop-blur-2xl
                transition-all duration-500
            "
            style={{
                backgroundColor: "var(--header-bg)",
            }}
        >
            {/* Header Top Glow */}
            <div
                className="pointer-events-none absolute -right-20 -top-32 -z-10 h-64 w-64 rounded-full opacity-30 blur-[90px] transition-all duration-700 group-hover/header:opacity-50"
                style={{
                    backgroundColor: "var(--primary)",
                }}
            />

            {/* Header Bottom Glow */}
            <div
                className="pointer-events-none absolute -bottom-28 left-1/4 -z-10 h-48 w-64 rounded-full opacity-15 blur-[90px]"
                style={{
                    backgroundColor: "var(--secondary)",
                }}
            />

            {/* Theme Top Line */}
            <div
                className="pointer-events-none absolute left-10 right-10 top-0 h-px opacity-60"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--primary), var(--secondary), transparent)",
                }}
            />

            <div className="relative z-10 flex items-center justify-between gap-4">

                {/* Right Section */}
                <div className="flex min-w-0 items-center gap-4">

                    <div className="hidden items-center gap-2 theme-text-secondary md:flex">
                        <CalendarDays
                            size={17}
                            style={{ color: "var(--primary)" }}
                        />

                        <span className="text-xs">{date}</span>
                    </div>

                    <div className="hidden h-7 w-px md:block bg-[var(--border)]" />

                    <div>
                        <h2 className="text-sm font-bold theme-text sm:text-base">
                            {isPersian ? "پنل مدیریت" : "Admin Panel"}
                        </h2>

                        <p className="mt-1 text-[10px] theme-text-muted sm:text-xs">
                            {isPersian
                                ? "به پنل مدیریت خوش آمدید 👋"
                                : "Welcome to your dashboard 👋"}
                        </p>
                    </div>
                </div>

                {/* Left Section */}
                <div className="flex items-center gap-2 sm:gap-3">

                    {/* Desktop Search */}
                    <div className="relative hidden lg:block">
                        <Search
                            size={17}
                            className={`absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                                isPersian ? "right-4" : "left-4"
                            }`}
                        />

                        <input
                            dir={direction}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={
                                isPersian
                                    ? "جستجو در پنل..."
                                    : "Search dashboard..."
                            }
                            className={`h-11 w-64 rounded-xl border theme-border theme-input text-xs theme-text outline-none transition-all placeholder:theme-text-muted focus:border-[var(--primary)]/50 focus:ring-4 focus:ring-[var(--primary-soft)] xl:w-80 ${
                                isPersian
                                    ? "pr-11 pl-16"
                                    : "pl-11 pr-16"
                            }`}
                        />

                        <div
                            dir="ltr"
                            className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-md border theme-border theme-surface-secondary px-2 py-1 text-[10px] theme-text-muted ${
                                isPersian ? "left-3" : "right-3"
                            }`}
                        >
                            <Command size={11} />
                            K
                        </div>
                    </div>

                    {/* Mobile Search */}
                    <button
                        type="button"
                        onClick={() => setMobileSearch(!mobileSearch)}
                        aria-label="Toggle search"
                        className="rounded-xl border theme-border theme-surface-secondary p-3 theme-text-secondary transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)] lg:hidden"
                    >
                        {mobileSearch ? (
                            <X size={18} />
                        ) : (
                            <Search size={18} />
                        )}
                    </button>

                    {/* Language Switcher */}
                    <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={toggleLanguage}
                        title={
                            isPersian
                                ? "Switch to English"
                                : "تغییر زبان به فارسی"
                        }
                        className="relative flex items-center gap-2 overflow-hidden rounded-xl border theme-border theme-surface-secondary px-3 py-3 theme-text-secondary transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                    >
                        <span
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100"
                            style={{
                                background:
                                    "linear-gradient(135deg, var(--primary-soft), transparent)",
                            }}
                        />

                        <Languages size={17} className="relative z-10" />

                        <span className="relative z-10 text-xs font-bold">
                            {isPersian ? "EN" : "FA"}
                        </span>
                    </motion.button>

                    {/* Notifications */}
                    <div className="relative">
                        <motion.button
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => {
                                setNotificationOpen(!notificationOpen);
                                setProfileOpen(false);
                            }}
                            aria-label="Notifications"
                            className="relative rounded-xl border theme-border theme-surface-secondary p-3 theme-text-secondary transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                        >
                            <Bell size={18} />

                            <span
                                className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 px-1 text-[9px] font-bold text-white"
                                style={{
                                    backgroundColor: "var(--primary)",
                                    borderColor: "var(--background)",
                                    boxShadow: "0 0 12px var(--primary)",
                                }}
                            >
                                3
                            </span>
                        </motion.button>

                        <AnimatePresence>
                            {notificationOpen && (
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 12,
                                        scale: 0.96,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: 12,
                                        scale: 0.96,
                                    }}
                                    dir={direction}
                                    className={`absolute top-14 w-[320px] overflow-hidden rounded-2xl border theme-border theme-card shadow-2xl sm:w-96 ${
                                        isPersian ? "left-0" : "right-0"
                                    }`}
                                    style={{
                                        boxShadow:
                                            "0 15px 50px color-mix(in srgb, var(--primary) 12%, transparent)",
                                    }}
                                >
                                    {/* Dropdown Glow */}
                                    <div
                                        className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full blur-[70px]"
                                        style={{
                                            background:
                                                "color-mix(in srgb, var(--primary) 20%, transparent)",
                                        }}
                                    />

                                    <div className="relative flex items-center justify-between border-b theme-border p-4">
                                        <div>
                                            <h3 className="text-sm font-bold theme-text">
                                                {isPersian
                                                    ? "اعلان‌ها"
                                                    : "Notifications"}
                                            </h3>

                                            <p className="mt-1 text-[10px] theme-text-muted">
                                                {isPersian
                                                    ? "آخرین اتفاقات پنل"
                                                    : "Latest dashboard activity"}
                                            </p>
                                        </div>

                                        <span
                                            className="rounded-lg border px-2 py-1 text-[10px]"
                                            style={{
                                                color: "var(--primary)",
                                                backgroundColor: "var(--primary-soft)",
                                                borderColor:
                                                    "color-mix(in srgb, var(--primary) 20%, transparent)",
                                            }}
                                        >
                                            {isPersian
                                                ? "۳ اعلان جدید"
                                                : "3 new notifications"}
                                        </span>
                                    </div>

                                    <div className="relative max-h-80 overflow-y-auto">
                                        {notifications.map((item) => {
                                            const Icon = item.icon;

                                            return (
                                                <div
                                                    key={item.id}
                                                    className="group flex gap-3 border-b theme-border p-4 transition-all duration-300 hover:bg-[var(--surface-hover)]"
                                                >
                                                    <div
                                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110"
                                                        style={{
                                                            color: "var(--primary)",
                                                            backgroundColor: "var(--primary-soft)",
                                                            borderColor:
                                                                "color-mix(in srgb, var(--primary) 20%, transparent)",
                                                        }}
                                                    >
                                                        <Icon size={18} />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="text-xs font-bold theme-text">
                                                            {item.title[language]}
                                                        </h4>

                                                        <p className="mt-1 text-[11px] leading-5 theme-text-secondary">
                                                            {item.description[language]}
                                                        </p>

                                                        <span className="mt-2 block text-[10px] theme-text-muted">
                                                            {item.time[language]}
                                                        </span>
                                                    </div>

                                                    <span
                                                        className="mt-2 h-2 w-2 shrink-0 rounded-full"
                                                        style={{
                                                            backgroundColor: "var(--primary)",
                                                            boxShadow: "0 0 10px var(--primary)",
                                                        }}
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setNotificationOpen(false)}
                                        className="relative flex w-full items-center justify-center gap-2 p-4 text-xs font-bold theme-primary transition hover:bg-[var(--primary-soft)]"
                                    >
                                        <Check size={15} />

                                        {isPersian
                                            ? "مشاهده همه اعلان‌ها"
                                            : "View all notifications"}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Profile */}
                    <div className="relative">
                        <motion.button
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            onClick={() => {
                                setProfileOpen(!profileOpen);
                                setNotificationOpen(false);
                            }}
                            className="flex items-center gap-2 rounded-xl border theme-border theme-surface-secondary p-1.5 transition-all duration-300 hover:border-[var(--primary)]/40 hover:bg-[var(--primary-soft)] sm:gap-3 sm:px-3"
                        >
                            {/* Avatar */}
                            <div
                                className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl"
                                style={{
                                    boxShadow:
                                        "0 0 0 2px color-mix(in srgb, var(--primary) 35%, transparent), 0 0 15px color-mix(in srgb, var(--primary) 20%, transparent)",
                                }}
                            >
                                <Image
                                    src="/avatar.jpg"
                                    alt="Administrator"
                                    fill
                                    priority
                                    sizes="36px"
                                    className="object-cover"
                                />
                            </div>

                            <div
                                className={`hidden sm:block ${
                                    isPersian ? "text-right" : "text-left"
                                }`}
                            >
                                <p className="text-xs font-bold theme-text">
                                    Administrator
                                </p>

                                <p className="mt-1 text-[10px] theme-text-muted">
                                    {isPersian
                                        ? "مدیر سیستم"
                                        : "System Administrator"}
                                </p>
                            </div>

                            <ChevronDown
                                size={15}
                                className={`hidden theme-text-muted transition-transform duration-300 sm:block ${
                                    profileOpen ? "rotate-180" : ""
                                }`}
                                style={{
                                    color: profileOpen
                                        ? "var(--primary)"
                                        : undefined,
                                }}
                            />
                        </motion.button>

                        <AnimatePresence>
                            {profileOpen && (
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 10,
                                        scale: 0.96,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: 10,
                                        scale: 0.96,
                                    }}
                                    dir={direction}
                                    className={`absolute top-14 w-56 overflow-hidden rounded-2xl border theme-border theme-card p-2 shadow-2xl ${
                                        isPersian ? "left-0" : "right-0"
                                    }`}
                                    style={{
                                        boxShadow:
                                            "0 15px 45px color-mix(in srgb, var(--primary) 12%, transparent)",
                                    }}
                                >
                                    <div
                                        className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full blur-[65px]"
                                        style={{
                                            background:
                                                "color-mix(in srgb, var(--primary) 18%, transparent)",
                                        }}
                                    />

                                    <div className="relative border-b theme-border px-3 py-3">
                                        <p className="text-xs font-bold theme-text">
                                            Administrator
                                        </p>

                                        <p
                                            dir="ltr"
                                            className={`mt-1 text-[10px] theme-text-muted ${
                                                isPersian
                                                    ? "text-right"
                                                    : "text-left"
                                            }`}
                                        >
                                            admin@example.com
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        className="relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                                    >
                                        <User size={16} />

                                        {isPersian
                                            ? "پروفایل من"
                                            : "My Profile"}
                                    </button>

                                    <button
                                        type="button"
                                        className="relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs theme-text-secondary transition hover:bg-[var(--primary-soft)] hover:text-[var(--primary)]"
                                    >
                                        <Settings size={16} />

                                        {isPersian
                                            ? "تنظیمات حساب"
                                            : "Account Settings"}
                                    </button>

                                    <div className="my-1 border-t theme-border" />

                                    <button
                                        type="button"
                                        className="relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs text-red-500 transition hover:bg-red-500/10"
                                    >
                                        <LogOut size={16} />

                                        {isPersian
                                            ? "خروج از حساب"
                                            : "Sign Out"}
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Mobile Search Input */}
            <AnimatePresence>
                {mobileSearch && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="relative z-10 overflow-hidden lg:hidden"
                    >
                        <div className="relative mt-4">
                            <Search
                                size={17}
                                className={`absolute top-1/2 -translate-y-1/2 theme-text-muted ${
                                    isPersian ? "right-4" : "left-4"
                                }`}
                            />

                            <input
                                dir={direction}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={
                                    isPersian
                                        ? "جستجو در پنل..."
                                        : "Search dashboard..."
                                }
                                className={`h-11 w-full rounded-xl border theme-border theme-input text-xs theme-text outline-none placeholder:theme-text-muted transition-all focus:border-[var(--primary)]/50 focus:ring-4 focus:ring-[var(--primary-soft)] ${
                                    isPersian
                                        ? "pr-11 pl-4"
                                        : "pl-11 pr-4"
                                }`}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}