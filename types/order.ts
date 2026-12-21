export type OrderStatus =
    | "pending"
    | "processing"
    | "completed"
    | "cancelled";

export type PaymentStatus =
    | "paid"
    | "unpaid"
    | "refunded";

export type PaymentMethod =
    | "online"
    | "card"
    | "wallet";

export interface OrderItem {
    id: number;
    productId: number;
    productName: string;
    quantity: number;
    price: number;
    image: string;
}

export interface Order {
    id: number;
    orderNumber: string;

    customer: {
        name: string;
        email: string;
        phone: string;
    };

    items: OrderItem[];

    subtotal: number;
    discount: number;
    total: number;

    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;

    address: string;
    trackingCode: string;

    createdAt: string;
    updatedAt: string;
}

export interface OrderFilters {
    search: string;
    status: OrderStatus | "all";
    paymentStatus: PaymentStatus | "all";
}

export interface OrderStatsData {
    total: number;
    pending: number;
    completed: number;
    revenue: number;
}