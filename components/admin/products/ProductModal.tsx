"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    PackagePlus,
    ImagePlus,
    Tag,
    DollarSign,
    Boxes,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";
import type { ProductForm, ProductItem } from "@/types/product";

interface ProductModalProps {
    open: boolean;
    product: ProductItem | null;
    categories: string[];
    onClose: () => void;
    onSubmit: (data: ProductForm) => void;
}

const emptyForm: ProductForm = {
    name: "",
    nameEn: "",
    slug: "",
    description: "",
    descriptionEn: "",
    category: "",
    categoryEn: "",
    price: 0,
    stock: 0,
    image: "",
    status: "active",
};

export default function ProductModal({
    open,
    product,
    categories,
    onClose,
    onSubmit,
}: ProductModalProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const [form, setForm] = useState<ProductForm>(emptyForm);

    const text = {
        title: product
            ? isPersian ? "ویرایش محصول" : "Edit Product"
            : isPersian ? "افزودن محصول جدید" : "Add New Product",

        subtitle: isPersian
            ? "اطلاعات محصول را به هر دو زبان وارد کنید."
            : "Enter product information in both languages.",

        persianInfo: isPersian ? "اطلاعات فارسی" : "Persian Information",
        englishInfo: isPersian ? "اطلاعات انگلیسی" : "English Information",
        generalInfo: isPersian ? "اطلاعات عمومی محصول" : "General Information",

        persianName: isPersian ? "نام محصول (فارسی)" : "Product Name (Persian)",
        persianCategory: isPersian ? "دسته‌بندی فارسی" : "Category (Persian)",
        persianDescription: isPersian ? "توضیحات فارسی" : "Description (Persian)",

        englishName: isPersian ? "نام محصول (انگلیسی)" : "Product Name (English)",
        englishCategory: isPersian ? "دسته‌بندی انگلیسی" : "Category (English)",
        englishDescription: isPersian ? "توضیحات انگلیسی" : "Description (English)",

        slug: isPersian ? "شناسه محصول (Slug)" : "Product Slug",
        price: isPersian ? "قیمت (تومان)" : "Price (Toman)",
        stock: isPersian ? "موجودی انبار" : "Stock Quantity",
        status: isPersian ? "وضعیت محصول" : "Product Status",
        image: isPersian ? "آدرس تصویر محصول" : "Product Image URL",

        persianNamePlaceholder: isPersian ? "نام محصول به فارسی" : "Product name in Persian",
        persianCategoryPlaceholder: isPersian ? "دسته‌بندی فارسی" : "Persian category",
        persianDescriptionPlaceholder: isPersian ? "توضیحات محصول به فارسی..." : "Product description in Persian...",

        englishNamePlaceholder: isPersian ? "نام محصول به انگلیسی" : "Product name in English",
        englishCategoryPlaceholder: isPersian ? "دسته‌بندی انگلیسی" : "English category",
        englishDescriptionPlaceholder: isPersian ? "توضیحات محصول به انگلیسی..." : "Product description in English...",

        active: isPersian ? "فعال" : "Active",
        inactive: isPersian ? "غیرفعال" : "Inactive",
        outOfStock: isPersian ? "ناموجود" : "Out of Stock",

        cancel: isPersian ? "انصراف" : "Cancel",
        save: isPersian ? "ذخیره تغییرات" : "Save Changes",
        create: isPersian ? "ایجاد محصول" : "Create Product",
        close: isPersian ? "بستن" : "Close",
        preview: isPersian ? "پیش‌نمایش محصول" : "Product Preview",
    };

    useEffect(() => {
        if (open) {
            setForm(
                product
                    ? {
                          name: product.name,
                          nameEn: product.nameEn ?? "",
                          slug: product.slug,
                          description: product.description,
                          descriptionEn: product.descriptionEn ?? "",
                          category: product.category,
                          categoryEn: product.categoryEn ?? "",
                          price: product.price,
                          stock: product.stock,
                          image: product.image,
                          status: product.status,
                      }
                    : { ...emptyForm },
            );
        }
    }, [open, product]);

    const update = <K extends keyof ProductForm>(
        key: K,
        value: ProductForm[K],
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
            !form.nameEn.trim() ||
            !form.slug.trim() ||
            !form.category.trim() ||
            !form.categoryEn.trim() ||
            form.price < 0 ||
            form.stock < 0
        ) {
            return;
        }

        onSubmit(form);
    };

    const inputClass =
        "h-12 w-full rounded-xl border theme-border theme-input px-4 text-sm theme-text outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]";

    const iconPosition = isPersian ? "right-3" : "left-3";
    const inputPadding = isPersian ? "pr-10" : "pl-10";

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    dir={direction}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 25, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        className="theme-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
                    >
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <div className="flex items-center gap-3">
                                <div
                                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                                    style={{
                                        background: "var(--primary-soft)",
                                        color: "var(--primary)",
                                    }}
                                >
                                    <PackagePlus size={21} />
                                </div>

                                <div>
                                    <h3 className="font-bold theme-text">
                                        {text.title}
                                    </h3>

                                    <p className="mt-1 text-xs theme-text-muted">
                                        {text.subtitle}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                aria-label={text.close}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5 p-6">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <h4 className="text-sm font-bold theme-text">
                                        {text.persianInfo}
                                    </h4>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.persianName}
                                    </label>

                                    <input
                                        required
                                        dir="rtl"
                                        value={form.name}
                                        onChange={(e) => update("name", e.target.value)}
                                        placeholder={text.persianNamePlaceholder}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.persianCategory}
                                    </label>

                                    <input
                                        required
                                        dir="rtl"
                                        value={form.category}
                                        onChange={(e) => update("category", e.target.value)}
                                        placeholder={text.persianCategoryPlaceholder}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.persianDescription}
                                    </label>

                                    <textarea
                                        rows={3}
                                        dir="rtl"
                                        value={form.description}
                                        onChange={(e) => update("description", e.target.value)}
                                        placeholder={text.persianDescriptionPlaceholder}
                                        className="w-full resize-none rounded-xl border theme-border theme-input p-4 text-sm theme-text outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--primary-soft)]"
                                    />
                                </div>

                                <div className="sm:col-span-2 border-t theme-border pt-5">
                                    <h4 className="text-sm font-bold theme-text">
                                        {text.englishInfo}
                                    </h4>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.englishName}
                                    </label>

                                    <input
                                        required
                                        dir="ltr"
                                        value={form.nameEn}
                                        onChange={(e) => update("nameEn", e.target.value)}
                                        placeholder={text.englishNamePlaceholder}
                                        className={`${inputClass} font-english`}
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.englishCategory}
                                    </label>

                                    <input
                                        required
                                        dir="ltr"
                                        value={form.categoryEn}
                                        onChange={(e) => update("categoryEn", e.target.value)}
                                        placeholder={text.englishCategoryPlaceholder}
                                        className={`${inputClass} font-english`}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.englishDescription}
                                    </label>

                                    <textarea
                                        rows={3}
                                        dir="ltr"
                                        value={form.descriptionEn}
                                        onChange={(e) => update("descriptionEn", e.target.value)}
                                        placeholder={text.englishDescriptionPlaceholder}
                                        className={`${inputClass} h-auto min-h-24 resize-none py-3 font-english`}
                                    />
                                </div>

                                <div className="sm:col-span-2 border-t theme-border pt-5">
                                    <h4 className="text-sm font-bold theme-text">
                                        {text.generalInfo}
                                    </h4>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.slug}
                                    </label>

                                    <div className="relative">
                                        <Tag
                                            size={17}
                                            className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                                        />

                                        <input
                                            required
                                            dir="ltr"
                                            value={form.slug}
                                            onChange={(e) => update("slug", e.target.value)}
                                            placeholder="product-name"
                                            className={`${inputClass} ${inputPadding} font-english`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.price}
                                    </label>

                                    <div className="relative">
                                        <DollarSign
                                            size={17}
                                            className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                                        />

                                        <input
                                            required
                                            min={0}
                                            type="number"
                                            value={form.price}
                                            onChange={(e) => update("price", Number(e.target.value))}
                                            className={`${inputClass} ${inputPadding}`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.stock}
                                    </label>

                                    <div className="relative">
                                        <Boxes
                                            size={17}
                                            className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                                        />

                                        <input
                                            required
                                            min={0}
                                            type="number"
                                            value={form.stock}
                                            onChange={(e) => update("stock", Number(e.target.value))}
                                            className={`${inputClass} ${inputPadding}`}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.status}
                                    </label>

                                    <select
                                        value={form.status}
                                        onChange={(e) =>
                                            update("status", e.target.value as ProductForm["status"])
                                        }
                                        className={`${inputClass} theme-option`}
                                    >
                                        <option value="active">{text.active}</option>
                                        <option value="inactive">{text.inactive}</option>
                                        <option value="out_of_stock">{text.outOfStock}</option>
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm theme-text-secondary">
                                        {text.image}
                                    </label>

                                    <div className="relative">
                                        <ImagePlus
                                            size={17}
                                            className={`absolute ${iconPosition} top-1/2 -translate-y-1/2 text-[var(--text-muted)]`}
                                        />

                                        <input
                                            dir="ltr"
                                            value={form.image}
                                            onChange={(e) => update("image", e.target.value)}
                                            placeholder="https://example.com/image.jpg"
                                            className={`${inputClass} ${inputPadding} font-english`}
                                        />
                                    </div>

                                    {form.image && (
                                        <div className="mt-3">
                                            <img
                                                src={form.image}
                                                alt={text.preview}
                                                className="h-24 w-24 rounded-xl border theme-border theme-surface-secondary object-cover"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t theme-border pt-5 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="h-12 rounded-xl border theme-border theme-surface-secondary px-5 text-sm theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text"
                                >
                                    {text.cancel}
                                </button>

                                <button
                                    type="submit"
                                    className="theme-primary-button h-12 rounded-xl px-7 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                                >
                                    {product ? text.save : text.create}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}