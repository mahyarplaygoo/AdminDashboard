export type ProductStatus = "active" | "inactive" | "out_of_stock";

export interface ProductItem {
    id: number;
    name: string;
    nameEn: string;
    slug: string;
    description: string;
    descriptionEn: string;
    category: string;
    categoryEn: string;
    price: number;
    stock: number;
    status: ProductStatus;
    image: string;
    createdAt: string;
}

export interface ProductForm {
    name: string;
    nameEn: string;
    slug: string;
    description: string;
    descriptionEn: string;
    category: string;
    categoryEn: string;
    price: number;
    stock: number;
    image: string;
    status: ProductStatus;
}

export interface ProductCategoryOption {
    value: string;
    label: string;
}

export interface ProductFilters {
    search: string;
    category: string;
    status: ProductStatus | "all";
}

export interface ProductStatsData {
    total: number;
    active: number;
    outOfStock: number;
    totalValue: number;
}