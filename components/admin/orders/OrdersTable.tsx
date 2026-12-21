"use client";

import { motion } from "framer-motion";

import {
    ShoppingBag,
    CreditCard,
    UserRound,
} from "lucide-react";

import type { Order } from "@/types/order";
import { initialOrders, initialOrdersEn } from "@/data/order";
import OrderActions from "./OrderActions";
import { useI18n } from "@/i18n/I18nProvider";

interface OrdersTableProps {
    orders: Order[];
    onView: (order: Order) => void;
    onEdit: (order: Order) => void;
    onDelete: (order: Order) => void;
}

export default function OrdersTable({
    orders,
    onView,
    onEdit,
    onDelete,
}: OrdersTableProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    // Localize order information
    const sourceOrders = isPersian ? initialOrders : initialOrdersEn;

    const localizedOrders = orders.map((order) => {
        const translatedOrder = sourceOrders.find(
            (item) => item.id === order.id
        );

        if (!translatedOrder) return order;

        return {
            ...order,
            customer: translatedOrder.customer,
            items: translatedOrder.items,
            address: translatedOrder.address,
            createdAt: translatedOrder.createdAt,
            updatedAt: translatedOrder.updatedAt,
        };
    });

    const statusLabels: Record<Order["status"], string> = {
        pending: isPersian ? "در انتظار" : "Pending",
        processing: isPersian ? "در حال پردازش" : "Processing",
        completed: isPersian ? "تکمیل‌شده" : "Completed",
        cancelled: isPersian ? "لغوشده" : "Cancelled",
    };

    const paymentLabels: Record<Order["paymentStatus"], string> = {
        paid: isPersian ? "پرداخت‌شده" : "Paid",
        unpaid: isPersian ? "پرداخت‌نشده" : "Unpaid",
        refunded: isPersian ? "مستردشده" : "Refunded",
    };

    return (
        <div
            dir={direction}
            className="theme-card overflow-hidden rounded-2xl"
        >
            {/* Header */}
            <div className="flex items-center justify-between border-b theme-border p-5">
                <div>
                    <h3 className="font-bold theme-text">
                        {isPersian ? "لیست سفارشات" : "Orders List"}
                    </h3>

                    <p className="mt-1 text-xs theme-text-muted">
                        {isPersian
                            ? "مشاهده و مدیریت سفارش‌های مشتریان"
                            : "View and manage customer orders"}
                    </p>
                </div>

                <span className="rounded-lg px-3 py-2 text-xs font-semibold theme-primary-soft theme-text">
                    {formatNumber(orders.length)}{" "}
                    {isPersian ? "سفارش" : "Orders"}
                </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[1050px] text-start">
                    <thead>
                        <tr className="border-b theme-border bg-[var(--surface-secondary)] text-xs theme-text-muted">
                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "سفارش" : "Order"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "مشتری" : "Customer"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "محصولات" : "Products"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "مبلغ" : "Amount"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "وضعیت سفارش" : "Order Status"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "پرداخت" : "Payment"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "تاریخ" : "Date"}
                            </th>

                            <th className="px-5 py-4 font-medium">
                                {isPersian ? "عملیات" : "Actions"}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[var(--border)]">
                        {localizedOrders.map((order, index) => (
                            <motion.tr
                                key={order.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="transition hover:bg-[var(--surface-hover)]"
                            >
                                {/* Order */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl theme-primary-soft theme-text">
                                            <ShoppingBag size={17} />
                                        </div>

                                        <div>
                                            <p
                                                dir="ltr"
                                                className="text-start text-sm font-semibold theme-text"
                                            >
                                                {order.orderNumber}
                                            </p>

                                            <p
                                                dir="ltr"
                                                className="mt-1 text-start text-[11px] theme-text-muted"
                                            >
                                                #{order.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Customer */}
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full theme-surface-secondary theme-text-secondary">
                                            <UserRound size={17} />
                                        </div>

                                        <div>
                                            <p className="text-sm theme-text">
                                                {order.customer.name}
                                            </p>

                                            <p
                                                dir="ltr"
                                                className="mt-1 text-start text-xs theme-text-muted"
                                            >
                                                {order.customer.phone}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                {/* Products */}
                                <td className="px-5 py-4">
                                    <div
                                        className={`flex ${
                                            isPersian
                                                ? "-space-x-2 space-x-reverse"
                                                : "-space-x-2"
                                        }`}
                                    >
                                        {order.items.slice(0, 3).map((item) => (
                                            <img
                                                key={item.id}
                                                src={item.image}
                                                alt={item.productName}
                                                title={item.productName}
                                                className="h-9 w-9 rounded-lg border-2 border-[var(--surface)] theme-surface-secondary object-cover"
                                            />
                                        ))}

                                        {order.items.length > 3 && (
                                            <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--surface)] theme-surface-secondary text-xs theme-text">
                                                +{formatNumber(order.items.length - 3)}
                                            </span>
                                        )}
                                    </div>
                                </td>

                                {/* Amount */}
                                <td className="px-5 py-4">
                                    <p className="whitespace-nowrap text-sm font-bold theme-text">
                                        {formatNumber(order.total)}
                                    </p>

                                    <p className="mt-1 text-[11px] theme-text-muted">
                                        {isPersian ? "تومان" : "Toman"}
                                    </p>
                                </td>

                                {/* Order Status */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs ${
                                            order.status === "completed"
                                                ? "bg-emerald-500/10 text-emerald-500"
                                                : order.status === "processing"
                                                    ? "bg-blue-500/10 text-blue-500"
                                                    : order.status === "pending"
                                                        ? "bg-amber-500/10 text-amber-500"
                                                        : "bg-rose-500/10 text-rose-500"
                                        }`}
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                        {statusLabels[order.status]}
                                    </span>
                                </td>

                                {/* Payment Status */}
                                <td className="px-5 py-4">
                                    <span
                                        className={`flex items-center gap-2 whitespace-nowrap text-xs ${
                                            order.paymentStatus === "paid"
                                                ? "text-emerald-500"
                                                : order.paymentStatus === "refunded"
                                                    ? "text-amber-500"
                                                    : "text-rose-500"
                                        }`}
                                    >
                                        <CreditCard size={14} />

                                        {paymentLabels[order.paymentStatus]}
                                    </span>
                                </td>

                                {/* Date */}
                                <td className="px-5 py-4 text-xs theme-text-secondary">
                                    <span dir="auto">
                                        {order.createdAt}
                                    </span>
                                </td>

                                {/* Actions */}
                                <td className="px-5 py-4">
                                    <OrderActions
                                        order={order}
                                        onView={onView}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                    />
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>

                {/* Empty State */}
                {orders.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-16">
                        <ShoppingBag
                            size={32}
                            className="mb-4 theme-text-muted"
                        />

                        <h3 className="font-semibold theme-text">
                            {isPersian
                                ? "سفارشی پیدا نشد!"
                                : "No Orders Found!"}
                        </h3>

                        <p className="mt-2 text-sm theme-text-muted">
                            {isPersian
                                ? "فیلترها یا عبارت جستجو را تغییر دهید."
                                : "Try changing your filters or search query."}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}