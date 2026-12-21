"use client";

import { motion } from "framer-motion";
import { Check, Palette, Sparkles } from "lucide-react";

import { themes } from "@/themes/themes";
import { useTheme } from "@/themes/ThemeProvider";
import { useI18n } from "@/i18n/I18nProvider";

export default function ThemeSelector() {
    const {
        colorTheme,
        setColorTheme,
        resetColorTheme,
    } = useTheme();

    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    return (
        <div className="space-y-6" dir={direction}>

            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                    <Palette size={22} />
                </div>

                <div>
                    <h3 className="theme-text font-bold">
                        {isPersian ? "رنگ‌بندی پنل" : "Color Theme"}
                    </h3>

                    <p className="theme-text-muted mt-1 text-xs">
                        {isPersian
                            ? "رنگ مورد علاقه خود را برای پنل انتخاب کنید."
                            : "Choose your favorite dashboard color."}
                    </p>
                </div>
            </div>

            {/* Theme Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {themes.map((theme, index) => {
                    const active = colorTheme === theme.id;

                    return (
                        <motion.button
                            key={theme.id}
                            type="button"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.04 }}
                            onClick={() => setColorTheme(theme.id)}
                            aria-pressed={active}
                            className={`group relative overflow-hidden rounded-2xl border p-4 text-start transition-all duration-300 ${
                                active
                                    ? "border-[var(--primary)] bg-[var(--primary-soft)] shadow-lg"
                                    : "theme-card hover:border-[var(--primary)]/50"
                            }`}
                        >
                            {/* Selected Badge */}
                            {active && (
                                <div className="absolute end-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-lg">
                                    <Check size={15} />
                                </div>
                            )}

                            {/* Preview */}
                            <div
                                className="mb-4 h-28 overflow-hidden rounded-xl border theme-border"
                                style={{
                                    background: theme.background,
                                }}
                            >
                                <div className="flex h-full flex-col gap-3 p-3">

                                    {/* Preview Header */}
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="h-6 w-6 rounded-lg"
                                            style={{
                                                background: theme.primary,
                                            }}
                                        />

                                        <div className="h-2 w-16 rounded-full bg-white/20" />

                                        <div className="ms-auto h-2 w-8 rounded-full bg-white/10" />
                                    </div>

                                    {/* Preview Content */}
                                    <div className="flex flex-1 gap-2">
                                        <div className="w-1/4 rounded-lg bg-white/10" />

                                        <div className="flex flex-1 flex-col gap-2">
                                            <div className="flex gap-2">
                                                <div
                                                    className="h-8 flex-1 rounded-lg"
                                                    style={{
                                                        background: `${theme.primary}45`,
                                                    }}
                                                />

                                                <div
                                                    className="h-8 flex-1 rounded-lg"
                                                    style={{
                                                        background: `${theme.secondary}45`,
                                                    }}
                                                />
                                            </div>

                                            <div className="flex flex-1 items-end gap-1 rounded-lg bg-white/10 p-2">
                                                {[35, 60, 45, 80, 55, 90, 65].map(
                                                    (height, i) => (
                                                        <div
                                                            key={i}
                                                            className="flex-1 rounded-t-sm"
                                                            style={{
                                                                height: `${height}%`,
                                                                background: theme.primary,
                                                                opacity: 0.5 + i * 0.07,
                                                            }}
                                                        />
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Theme Info */}
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h4 className="theme-text text-sm font-bold">
                                        {isPersian
                                            ? theme.nameFa
                                            : theme.name}
                                    </h4>

                                    <p className="theme-text-muted mt-1 text-xs">
                                        {theme.description}
                                    </p>
                                </div>

                                {/* Colors */}
                                <div className="flex items-center">
                                    <span
                                        className="h-6 w-6 rounded-full border-2 border-[var(--surface)]"
                                        style={{
                                            background: theme.primary,
                                        }}
                                    />

                                    <span
                                        className="-ms-2 h-6 w-6 rounded-full border-2 border-[var(--surface)]"
                                        style={{
                                            background: theme.secondary,
                                        }}
                                    />
                                </div>
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Reset Theme */}
            <div className="theme-card flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                        <Sparkles size={19} />
                    </div>

                    <div>
                        <p className="theme-text text-sm font-semibold">
                            {isPersian
                                ? "بازگشت به تم پیش‌فرض"
                                : "Reset Theme"}
                        </p>

                        <p className="theme-text-muted mt-1 text-xs">
                            {isPersian
                                ? "رنگ‌بندی پنل به حالت اولیه برمی‌گردد."
                                : "Restore the default dashboard colors."}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={resetColorTheme}
                    className="shrink-0 rounded-xl border theme-border px-4 py-2.5 text-sm font-semibold theme-text transition hover:bg-[var(--surface-hover)]"
                >
                    {isPersian ? "بازنشانی تم" : "Reset"}
                </button>
            </div>
        </div>
    );
}