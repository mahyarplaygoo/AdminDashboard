"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    UserPlus,
    UserRound,
    Mail,
    Phone,
    AtSign,
    ShieldCheck,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { AddUserForm, UserRole } from "@/types/user";

interface AddUserModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (user: AddUserForm) => void;
}

const initialForm: AddUserForm = {
    name: "",
    username: "",
    email: "",
    phone: "",
    role: "user",
    status: "active",
};

export default function AddUserModal({
    open,
    onClose,
    onSubmit,
}: AddUserModalProps) {
    const [form, setForm] = useState<AddUserForm>(initialForm);

    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const updateField = (
        key: keyof AddUserForm,
        value: string,
    ) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (
            !form.name.trim() ||
            !form.username.trim() ||
            !form.email.trim()
        ) {
            return;
        }

        onSubmit(form);
        setForm(initialForm);
    };

    const fields = [
        {
            key: "name" as const,
            label: isPersian ? "نام و نام خانوادگی" : "Full Name",
            placeholder: isPersian ? "مثلاً علی محمدی" : "John Doe",
            icon: UserRound,
            type: "text",
            direction: direction,
        },
        {
            key: "username" as const,
            label: isPersian ? "نام کاربری" : "Username",
            placeholder: "username",
            icon: AtSign,
            type: "text",
            direction: "ltr" as const,
        },
        {
            key: "email" as const,
            label: isPersian ? "آدرس ایمیل" : "Email Address",
            placeholder: "example@email.com",
            icon: Mail,
            type: "email",
            direction: "ltr" as const,
        },
        {
            key: "phone" as const,
            label: isPersian ? "شماره تماس" : "Phone Number",
            placeholder: "09123456789",
            icon: Phone,
            type: "tel",
            direction: "ltr" as const,
        },
    ];

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        dir={direction}
                        initial={{ opacity: 0, y: 25, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        className="theme-card max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <div className="flex items-center gap-3">
                                <div
                                    className="flex h-11 w-11 items-center justify-center rounded-xl border"
                                    style={{
                                        background: "var(--primary-soft)",
                                        color: "var(--primary)",
                                        borderColor: "var(--primary-soft)",
                                    }}
                                >
                                    <UserPlus size={21} />
                                </div>

                                <div>
                                    <h3 className="font-bold theme-text">
                                        {isPersian
                                            ? "افزودن کاربر جدید"
                                            : "Add New User"}
                                    </h3>

                                    <p className="mt-1 text-xs theme-text-muted">
                                        {isPersian
                                            ? "اطلاعات حساب کاربری را وارد کنید."
                                            : "Enter the user's account information."}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label={isPersian ? "بستن" : "Close"}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5 p-6">
                            <div className="grid gap-5 sm:grid-cols-2">
                                {fields.map((field) => {
                                    const Icon = field.icon;

                                    return (
                                        <div key={field.key}>
                                            <label className="mb-2 block text-sm theme-text-secondary">
                                                {field.label}
                                            </label>

                                            <div className="relative">
                                                <Icon
                                                    size={17}
                                                    className={`absolute ${
                                                        isPersian
                                                            ? "right-3"
                                                            : "left-3"
                                                    } top-1/2 -translate-y-1/2 theme-text-muted`}
                                                />

                                                <input
                                                    type={field.type}
                                                    required={field.key !== "phone"}
                                                    value={form[field.key]}
                                                    onChange={(e) =>
                                                        updateField(
                                                            field.key,
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder={field.placeholder}
                                                    dir={field.direction}
                                                    className={`theme-input h-12 w-full rounded-xl border theme-border ${
                                                        isPersian
                                                            ? "pr-10 pl-4"
                                                            : "pl-10 pr-4"
                                                    } text-sm theme-text outline-none transition placeholder:theme-text-muted focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]`}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Role */}
                            <div>
                                <label className="mb-2 block text-sm theme-text-secondary">
                                    {isPersian ? "نقش کاربر" : "User Role"}
                                </label>

                                <div className="relative">
                                    <ShieldCheck
                                        size={17}
                                        className={`absolute ${
                                            isPersian
                                                ? "right-3"
                                                : "left-3"
                                        } top-1/2 -translate-y-1/2 theme-text-muted`}
                                    />

                                    <select
                                        value={form.role}
                                        onChange={(e) =>
                                            updateField(
                                                "role",
                                                e.target.value as UserRole,
                                            )
                                        }
                                        className={`theme-input h-12 w-full appearance-none rounded-xl border theme-border ${
                                            isPersian
                                                ? "pr-10 pl-4"
                                                : "pl-10 pr-4"
                                        } text-sm theme-text outline-none transition focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]`}
                                    >
                                        <option value="user" className="theme-option">
                                            {isPersian ? "کاربر عادی" : "User"}
                                        </option>

                                        <option value="moderator" className="theme-option">
                                            {isPersian ? "ناظر" : "Moderator"}
                                        </option>

                                        <option value="admin" className="theme-option">
                                            {isPersian ? "مدیر" : "Admin"}
                                        </option>
                                    </select>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col-reverse gap-3 border-t theme-border pt-5 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="h-12 rounded-xl border theme-border px-5 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text"
                                >
                                    {isPersian ? "انصراف" : "Cancel"}
                                </button>

                                <button
                                    type="submit"
                                    className="theme-primary-button flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                                >
                                    <UserPlus size={17} />

                                    {isPersian ? "ایجاد کاربر" : "Create User"}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}