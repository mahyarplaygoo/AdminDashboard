"use client";

import { useMemo, useState } from "react";

import type {
    Order,
    OrderFilters,
    OrderStatus,
    OrderStatsData,
} from "@/types/order";

import { initialOrders } from "@/data/order";

import OrdersHeader from "@/components/admin/orders/OrdersHeader";
import OrdersStats from "@/components/admin/orders/OrdersStats";
import OrdersFilters from "@/components/admin/orders/OrdersFilters";
import OrdersTable from "@/components/admin/orders/OrdersTable";
import OrderDetailsModal from "@/components/admin/orders/OrderDetailsModal";
import OrderStatusModal from "@/components/admin/orders/OrderStatusModal";
import Pagination from "@/components/admin/orders/Pagination";

const initialFilters: OrderFilters = {
    search: "",
    status: "all",
    paymentStatus: "all",
};

const ITEMS_PER_PAGE = 5;

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>(initialOrders);

    const [filters, setFilters] =
        useState<OrderFilters>(initialFilters);

    const [currentPage, setCurrentPage] = useState(1);

    const [selectedOrder, setSelectedOrder] =
        useState<Order | null>(null);

    const [editingOrder, setEditingOrder] =
        useState<Order | null>(null);

    const [statusModalOpen, setStatusModalOpen] = useState(false);

    const stats: OrderStatsData = useMemo(() => ({
        total: orders.length,

        pending: orders.filter(
            (order) => order.status === "pending",
        ).length,

        completed: orders.filter(
            (order) => order.status === "completed",
        ).length,

        revenue: orders
            .filter((order) => order.paymentStatus === "paid")
            .reduce((total, order) => total + order.total, 0),
    }), [orders]);

    const filteredOrders = useMemo(() => {
        const search = filters.search.toLowerCase().trim();

        return orders.filter((order) => {
            const matchesSearch =
                order.orderNumber.toLowerCase().includes(search) ||
                order.customer.name.toLowerCase().includes(search) ||
                order.customer.email.toLowerCase().includes(search) ||
                order.customer.phone.includes(search) ||
                order.items.some((item) =>
                    item.productName.toLowerCase().includes(search),
                );

            const matchesStatus =
                filters.status === "all" ||
                order.status === filters.status;

            const matchesPayment =
                filters.paymentStatus === "all" ||
                order.paymentStatus === filters.paymentStatus;

            return matchesSearch && matchesStatus && matchesPayment;
        });
    }, [orders, filters]);

    const totalPages = Math.ceil(
        filteredOrders.length / ITEMS_PER_PAGE,
    );

    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
    );

    const handleFiltersChange = (newFilters: OrderFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleEdit = (order: Order) => {
        setEditingOrder(order);
        setStatusModalOpen(true);
    };

    const handleStatusSubmit = (
        id: number,
        status: OrderStatus,
    ) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === id
                    ? {
                        ...order,
                        status,
                        updatedAt: new Intl.DateTimeFormat("fa-IR").format(
                            new Date(),
                        ),
                    }
                    : order,
            ),
        );

        setStatusModalOpen(false);
        setEditingOrder(null);
    };

    const handleDelete = (order: Order) => {
        const confirmed = window.confirm(
            `آیا از حذف سفارش ${order.orderNumber} مطمئن هستید؟`,
        );

        if (!confirmed) return;

        setOrders((prev) =>
            prev.filter((item) => item.id !== order.id),
        );

        if (selectedOrder?.id === order.id) {
            setSelectedOrder(null);
        }
    };

    const handleExport = () => {
        const headers = [
            "Order Number",
            "Customer",
            "Phone",
            "Total",
            "Status",
            "Payment Status",
            "Created At",
        ];

        const rows = filteredOrders.map((order) => [
            order.orderNumber,
            order.customer.name,
            order.customer.phone,
            order.total,
            order.status,
            order.paymentStatus,
            order.createdAt,
        ]);

        const csv = [
            headers.join(","),
            ...rows.map((row) =>
                row.map((value) =>
                    `"${String(value).replace(/"/g, '""')}"`,
                ).join(","),
            ),
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" },
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "orders.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    const handleRefresh = () => {
        setFilters(initialFilters);
        setCurrentPage(1);
    };

    return (
        <div className="min-h-screen">
            <OrdersHeader
                onExport={handleExport}
                onRefresh={handleRefresh}
            />

            <OrdersStats stats={stats} />

            <OrdersFilters
                filters={filters}
                onChange={handleFiltersChange}
            />

            <OrdersTable
                orders={paginatedOrders}
                onView={setSelectedOrder}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            <OrderDetailsModal
                order={selectedOrder}
                onClose={() => setSelectedOrder(null)}
            />

            <OrderStatusModal
                order={statusModalOpen ? editingOrder : null}
                onClose={() => {
                    setStatusModalOpen(false);
                    setEditingOrder(null);
                }}
                onSubmit={handleStatusSubmit}
            />
        </div>
    );
}