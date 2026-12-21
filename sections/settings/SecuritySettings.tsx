"use client";

import { useState } from "react";

import {
    ShieldCheck,
    KeyRound,
    Monitor,
    Smartphone,
    Eye,
    EyeOff,
    AlertCircle,
} from "lucide-react";

import SettingsSection from "@/components/admin/settings/SettingsSection";
import SessionCard from "@/components/admin/settings/SessionCard";

import type { SettingsText } from "../types/settings";

interface Props {
    isPersian: boolean;
    text: SettingsText;
    showMessage: (message: string) => void;
}

export default function SecuritySettings({
    isPersian,
    text,
    showMessage,
}: Props) {
    const [showPassword, setShowPassword] = useState(false);

    const [passwords, setPasswords] = useState({
        current: "",
        new: "",
        confirm: "",
    });

    const [passwordError, setPasswordError] = useState("");

    const changePassword = () => {
        setPasswordError("");

        if (!passwords.current || !passwords.new || !passwords.confirm) {
            setPasswordError(text.fillPasswords);
            return;
        }

        if (passwords.new.length < 8) {
            setPasswordError(text.passwordLength);
            return;
        }

        if (passwords.new !== passwords.confirm) {
            setPasswordError(text.passwordMismatch);
            return;
        }

        if (passwords.current === passwords.new) {
            setPasswordError(text.samePassword);
            return;
        }

        setPasswords({
            current: "",
            new: "",
            confirm: "",
        });

        showMessage(text.passwordBackend);
    };

    return (
        <SettingsSection
            title={text.securityTitle}
            description={text.securityDescription}
            icon={ShieldCheck}
        >
            <div className="flex items-center gap-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <ShieldCheck size={24} />
                </div>

                <div>
                    <p className="font-bold theme-text">
                        {text.securityStatus}
                    </p>

                    <p className="mt-1 text-xs text-emerald-500">
                        {text.secure}
                    </p>
                </div>
            </div>

            <div className="space-y-4 rounded-2xl border theme-border theme-surface-secondary p-5">
                <div className="flex items-center gap-3">
                    <KeyRound className="text-indigo-500" size={20} />

                    <div>
                        <h3 className="font-bold theme-text">
                            {text.changePassword}
                        </h3>

                        <p className="mt-1 text-xs theme-text-muted">
                            {text.changePasswordDescription}
                        </p>
                    </div>
                </div>

                {[
                    { key: "current", label: text.currentPassword },
                    { key: "new", label: text.newPassword },
                    { key: "confirm", label: text.confirmPassword },
                ].map((field) => (
                    <div key={field.key} className="space-y-2">
                        <label className="text-xs theme-text-secondary">
                            {field.label}
                        </label>

                        <div className="relative">
                            <input
                                dir="ltr"
                                type={showPassword ? "text" : "password"}
                                value={
                                    passwords[
                                        field.key as keyof typeof passwords
                                    ]
                                }
                                onChange={(e) =>
                                    setPasswords((prev) => ({
                                        ...prev,
                                        [field.key]: e.target.value,
                                    }))
                                }
                                className="theme-input theme-border theme-text w-full rounded-xl border px-4 py-3 text-start text-sm outline-none transition placeholder:text-[var(--text-muted)] focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10"
                                placeholder="••••••••"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute top-1/2 -translate-y-1/2 text-[var(--text-muted)] transition hover:text-[var(--text-primary)] ${
                                    isPersian ? "left-4" : "right-4"
                                }`}
                                aria-label={
                                    showPassword
                                        ? isPersian
                                            ? "مخفی کردن رمز عبور"
                                            : "Hide password"
                                        : isPersian
                                          ? "نمایش رمز عبور"
                                          : "Show password"
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={17} />
                                ) : (
                                    <Eye size={17} />
                                )}
                            </button>
                        </div>
                    </div>
                ))}

                {passwordError && (
                    <p className="flex items-center gap-2 text-xs text-rose-500">
                        <AlertCircle size={15} />
                        {passwordError}
                    </p>
                )}

                <button
                    type="button"
                    onClick={changePassword}
                    className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-600"
                >
                    {text.changePasswordButton}
                </button>
            </div>

            <div className="space-y-4">
                <h3 className="font-bold theme-text">
                    {text.activeSessions}
                </h3>

                <SessionCard
                    icon={Monitor}
                    title={text.currentDevice}
                    description={text.desktopBrowser}
                    active
                    isPersian={isPersian}
                />

                <SessionCard
                    icon={Smartphone}
                    title={text.mobileDevice}
                    description={text.sampleSession}
                    active={false}
                    isPersian={isPersian}
                />
            </div>
        </SettingsSection>
    );
}