"use client";

import { useMemo, useState } from "react";

import { useI18n } from "@/i18n/I18nProvider";

import type {
    ProductItem,
    ProductForm,
    ProductFilters,
    ProductStatsData,
    ProductCategoryOption,
} from "@/types/product";

import ProductsHeader from "@/components/admin/products/ProductsHeader";
import ProductsStats from "@/components/admin/products/ProductsStats";
import ProductsFilters from "@/components/admin/products/ProductsFilters";
import ProductsTable from "@/components/admin/products/ProductsTable";
import ProductModal from "@/components/admin/products/ProductModal";
import ProductDetailsModal from "@/components/admin/products/ProductDetailsModal";
import Pagination from "@/components/admin/products/Pagination";

const initialProducts: ProductItem[] = [
    {
        id: 1001,
        name: "هدفون بی‌سیم Sony",
        nameEn: "Sony Wireless Headphones",
        slug: "sony-wireless-headphone",
        description: "هدفون بی‌سیم با کیفیت صدای عالی و حذف نویز.",
        descriptionEn: "Wireless headphones with excellent sound quality and noise cancellation.",
        category: "لوازم دیجیتال",
        categoryEn: "Digital Accessories",
        price: 3500000,
        stock: 24,
        status: "active",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        createdAt: "۱۴۰۴/۰۸/۱۲",
    },
    {
        id: 1002,
        name: "ساعت هوشمند",
        nameEn: "Smart Watch",
        slug: "smart-watch",
        description: "ساعت هوشمند با امکانات ورزشی و سلامتی.",
        descriptionEn: "Smart watch with fitness and health tracking features.",
        category: "گجت",
        categoryEn: "Gadgets",
        price: 4200000,
        stock: 12,
        status: "active",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        createdAt: "۱۴۰۴/۰۸/۱۵",
    },
    {
        id: 1003,
        name: "کفش ورزشی",
        nameEn: "Sports Shoes",
        slug: "sport-shoes",
        description: "کفش سبک و راحت مناسب فعالیت‌های روزمره.",
        descriptionEn: "Lightweight and comfortable shoes for everyday activities.",
        category: "پوشاک",
        categoryEn: "Clothing",
        price: 2800000,
        stock: 0,
        status: "out_of_stock",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        createdAt: "۱۴۰۴/۰۹/۰۱",
    },
    {
        id: 1004,
        name: "کیبورد مکانیکال",
        nameEn: "Mechanical Keyboard",
        slug: "mechanical-keyboard",
        description: "کیبورد مکانیکال مناسب برنامه‌نویسی و گیمینگ.",
        descriptionEn: "Mechanical keyboard suitable for programming and gaming.",
        category: "لوازم دیجیتال",
        categoryEn: "Digital Accessories",
        price: 1950000,
        stock: 8,
        status: "active",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
        createdAt: "۱۴۰۴/۰۹/۰۵",
    },
    {
        id: 1005,
        name: "عینک آفتابی",
        nameEn: "Sunglasses",
        slug: "sunglasses",
        description: "عینک آفتابی با طراحی مدرن.",
        descriptionEn: "Sunglasses with a modern design.",
        category: "اکسسوری",
        categoryEn: "Accessories",
        price: 1200000,
        stock: 15,
        status: "inactive",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
        createdAt: "۱۴۰۴/۰۹/۱۰",
    },
    {
        id: 1006,
        name: "دوربین دیجیتال",
        nameEn: "Digital Camera",
        slug: "digital-camera",
        description: "دوربین دیجیتال مناسب عکاسی و تولید محتوا.",
        descriptionEn: "Digital camera suitable for photography and content creation.",
        category: "لوازم دیجیتال",
        categoryEn: "Digital Accessories",
        price: 12500000,
        stock: 5,
        status: "active",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
        createdAt: "۱۴۰۴/۰۹/۱۵",
    },
];

const initialFilters: ProductFilters = {
    search: "",
    category: "all",
    status: "all",
};

const ITEMS_PER_PAGE = 5;

export default function ProductsPage() {
    const { language } = useI18n();

    const isPersian = language === "fa";

    const [products, setProducts] = useState<ProductItem[]>(initialProducts);

    const [filters, setFilters] =
        useState<ProductFilters>(initialFilters);

    const [currentPage, setCurrentPage] = useState(1);

    const [selectedProduct, setSelectedProduct] =
        useState<ProductItem | null>(null);

    const [editingProduct, setEditingProduct] =
        useState<ProductItem | null>(null);

    const [modalOpen, setModalOpen] = useState(false);

    const categories = useMemo(
        () => Array.from(new Set(products.map((p) => p.category))),
        [products],
    );

    const categoryOptions: ProductCategoryOption[] = useMemo(
        () =>
            Array.from(
                new Map(
                    products.map((product) => [
                        product.category,
                        {
                            value: product.category,
                            label: isPersian
                                ? product.category
                                : product.categoryEn || product.category,
                        },
                    ]),
                ).values(),
            ),
        [products, isPersian],
    );

    const localizedProducts = useMemo(
        () =>
            products.map((product) => ({
                ...product,
                name: isPersian
                    ? product.name
                    : product.nameEn || product.name,
                description: isPersian
                    ? product.description
                    : product.descriptionEn || product.description,
                category: isPersian
                    ? product.category
                    : product.categoryEn || product.category,
            })),
        [products, isPersian],
    );

    const localizedSelectedProduct = useMemo(() => {
        if (!selectedProduct) return null;

        return localizedProducts.find(
            (product) => product.id === selectedProduct.id,
        ) ?? null;
    }, [selectedProduct, localizedProducts]);

    const stats: ProductStatsData = useMemo(
        () => ({
            total: products.length,

            active: products.filter(
                (p) => p.status === "active",
            ).length,

            outOfStock: products.filter(
                (p) => p.stock === 0 || p.status === "out_of_stock",
            ).length,

            totalValue: products.reduce(
                (total, product) => total + product.price * product.stock,
                0,
            ),
        }),
        [products],
    );

    const filteredProducts = useMemo(() => {
        const search = filters.search.toLowerCase().trim();

        return localizedProducts.filter((product) => {
            const original = products.find((p) => p.id === product.id);

            const matchesSearch =
                product.name.toLowerCase().includes(search) ||
                product.nameEn.toLowerCase().includes(search) ||
                product.slug.toLowerCase().includes(search) ||
                product.category.toLowerCase().includes(search) ||
                original?.category.toLowerCase().includes(search) ||
                String(product.id).includes(search);

            const matchesCategory =
                filters.category === "all" ||
                original?.category === filters.category;

            const matchesStatus =
                filters.status === "all" ||
                product.status === filters.status;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [localizedProducts, products, filters]);

    const totalPages = Math.ceil(
        filteredProducts.length / ITEMS_PER_PAGE,
    );

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
    );

    const handleFiltersChange = (newFilters: ProductFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setModalOpen(true);
    };

    const handleEdit = (product: ProductItem) => {
        const original = products.find((p) => p.id === product.id);

        if (!original) return;

        setEditingProduct(original);
        setModalOpen(true);
    };

    const handleSubmit = (form: ProductForm) => {
        const slug = form.slug.trim().toLowerCase();

        const duplicateSlug = products.some(
            (p) =>
                p.slug.toLowerCase() === slug &&
                p.id !== editingProduct?.id,
        );

        if (duplicateSlug) {
            alert(
                isPersian
                    ? "این شناسه محصول قبلاً استفاده شده است."
                    : "This product slug is already in use.",
            );
            return;
        }

        const status =
            form.stock === 0 ? "out_of_stock" : form.status;

        if (editingProduct) {
            setProducts((prev) =>
                prev.map((product) =>
                    product.id === editingProduct.id
                        ? {
                              ...product,
                              ...form,
                              slug,
                              status,
                          }
                        : product,
                ),
            );
        } else {
            const newProduct: ProductItem = {
                ...form,
                slug,
                id: Date.now(),
                status,
                createdAt: new Intl.DateTimeFormat(
                    isPersian ? "fa-IR" : "en-US",
                ).format(new Date()),
            };

            setProducts((prev) => [newProduct, ...prev]);
            setFilters(initialFilters);
            setCurrentPage(1);
        }

        setModalOpen(false);
        setEditingProduct(null);
    };

    const handleDelete = (product: ProductItem) => {
        const original = products.find((p) => p.id === product.id);

        if (!original) return;

        const confirmed = window.confirm(
            isPersian
                ? `آیا از حذف محصول «${original.name}» مطمئن هستید؟`
                : `Are you sure you want to delete "${original.nameEn}"?`,
        );

        if (!confirmed) return;

        setProducts((prev) =>
            prev.filter((p) => p.id !== original.id),
        );

        if (selectedProduct?.id === original.id) {
            setSelectedProduct(null);
        }

        if (editingProduct?.id === original.id) {
            setEditingProduct(null);
            setModalOpen(false);
        }
    };

    const handleToggle = (product: ProductItem) => {
        const original = products.find((p) => p.id === product.id);

        if (!original) return;

        if (
            original.stock === 0 &&
            original.status !== "out_of_stock"
        ) {
            alert(
                isPersian
                    ? "این محصول موجودی ندارد و نمی‌تواند فعال شود."
                    : "This product is out of stock and cannot be activated.",
            );
            return;
        }

        setProducts((prev) =>
            prev.map((p) =>
                p.id === original.id
                    ? {
                          ...p,
                          status:
                              p.status === "active"
                                  ? "inactive"
                                  : "active",
                      }
                    : p,
            ),
        );
    };

    const handleExport = () => {
        const headers = [
            "ID",
            "Name",
            "Slug",
            "Category",
            "Price",
            "Stock",
            "Status",
            "Created At",
        ];

        const rows = filteredProducts.map((p) => [
            p.id,
            p.name,
            p.slug,
            p.category,
            p.price,
            p.stock,
            p.status,
            p.createdAt,
        ]);

        const csv = [
            headers.join(","),
            ...rows.map((row) =>
                row
                    .map((value) =>
                        `"${String(value).replace(/"/g, '""')}"`,
                    )
                    .join(","),
            ),
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" },
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "products.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen">
            <ProductsHeader
                onAdd={handleAdd}
                onExport={handleExport}
            />

            <ProductsStats stats={stats} />

            <ProductsFilters
                filters={filters}
                categories={categoryOptions}
                onChange={handleFiltersChange}
            />

            <ProductsTable
                products={paginatedProducts}
                onView={(product) => {
                    const original = products.find(
                        (p) => p.id === product.id,
                    );

                    setSelectedProduct(original ?? null);
                }}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggle={handleToggle}
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            <ProductModal
                open={modalOpen}
                product={editingProduct}
                categories={categories}
                onClose={() => {
                    setModalOpen(false);
                    setEditingProduct(null);
                }}
                onSubmit={handleSubmit}
            />

            <ProductDetailsModal
                product={localizedSelectedProduct}
                onClose={() => setSelectedProduct(null)}
            />
        </div>
    );
}