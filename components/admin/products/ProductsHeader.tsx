"use client";

import { motion } from "framer-motion";
import {
    Package,
    Plus,
    Download,
    ArrowUpLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

interface ProductsHeaderProps {
    onAdd: () => void;
    onExport: () => void;
}

export default function ProductsHeader({
    onAdd,
    onExport,
}: ProductsHeaderProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    return (
        <motion.div
            dir={direction}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
        >
            <div>
                <div className="mb-3 flex items-center gap-2">
                    <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                            borderColor: "var(--primary-soft)",
                            background: "var(--primary-soft)",
                            color: "var(--primary)",
                        }}
                    >
                        <Package size={19} />
                    </div>

                    <span
                        className="text-sm font-medium"
                        style={{ color: "var(--primary)" }}
                    >
                        {isPersian ? "مدیریت فروشگاه" : "Store Management"}
                    </span>
                </div>

                <h1 className="mb-2 text-2xl font-bold theme-text md:text-3xl">
                    {isPersian ? "مدیریت محصولات" : "Product Management"}
                </h1>

                <p className="text-sm theme-text-secondary">
                    {isPersian
                        ? "محصولات فروشگاه را مدیریت، ویرایش و بررسی کنید."
                        : "Manage, edit, and review your store products."}
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
                <motion.button
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onExport}
                    className="flex h-12 items-center gap-2 rounded-xl border theme-border theme-surface-secondary px-4 text-sm theme-text-secondary transition"
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--primary)";
                        e.currentTarget.style.background = "var(--primary-soft)";
                        e.currentTarget.style.color = "var(--primary)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "";
                        e.currentTarget.style.background = "";
                        e.currentTarget.style.color = "";
                    }}
                >
                    <Download size={17} />
                    {isPersian ? "خروجی CSV" : "Export CSV"}
                </motion.button>

                <motion.button
                    whileHover={{
                        y: -3,
                        boxShadow: "0 10px 30px var(--primary-soft)",
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onAdd}
                    className="theme-primary-button flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-lg"
                >
                    <Plus size={19} />

                    {isPersian ? "افزودن محصول" : "Add Product"}

                    <ArrowUpLeft
                        size={16}
                        className={isPersian ? "" : "rotate-180"}
                    />
                </motion.button>
            </div>
        </motion.div>
    );
}