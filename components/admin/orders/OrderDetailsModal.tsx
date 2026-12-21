"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
    X,
    UserRound,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    CreditCard,
    Package,
    CheckCircle2,
    Clock3,
    Truck,
} from "lucide-react";

import type { Order } from "@/types/order";
import { useI18n } from "@/i18n/I18nProvider";

interface OrderDetailsModalProps {
    order: Order | null;
    onClose: () => void;
}

export default function OrderDetailsModal({
    order,
    onClose,
}: OrderDetailsModalProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    const statusLabels: Record<Order["status"], string> = {
        pending: isPersian ? "در انتظار بررسی" : "Pending",
        processing: isPersian ? "در حال پردازش" : "Processing",
        completed: isPersian ? "تکمیل‌شده" : "Completed",
        cancelled: isPersian ? "لغوشده" : "Cancelled",
    };

    const paymentLabels: Record<Order["paymentStatus"], string> = {
        paid: isPersian ? "پرداخت‌شده" : "Paid",
        unpaid: isPersian ? "پرداخت‌نشده" : "Unpaid",
        refunded: isPersian ? "مستردشده" : "Refunded",
    };

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const currency = isPersian ? "تومان" : "Toman";

    const statusColors: Record<Order["status"], string> = {
        pending: "text-amber-500",
        processing: "text-sky-500",
        completed: "text-emerald-500",
        cancelled: "text-rose-500",
    };

    const paymentColors: Record<Order["paymentStatus"], string> = {
        paid: "text-emerald-500",
        unpaid: "text-amber-500",
        refunded: "text-rose-500",
    };

    const infoCardClass =
        "rounded-xl border theme-border theme-surface-secondary p-4";

    const sectionTitleClass =
        "mb-3 flex items-center gap-2 text-sm font-bold theme-text";

    const infoIconClass = "shrink-0 theme-text-muted";

    const primaryIconClass = "shrink-0 text-[var(--primary)]";

    return (
        <AnimatePresence>
            {order && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    dir={direction}
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="theme-card max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b theme-border p-5">
                            <div>
                                <h3 className="font-bold theme-text">
                                    {isPersian ? "جزئیات سفارش" : "Order Details"}
                                </h3>

                                <p className="mt-1 text-xs theme-text-muted" dir="ltr">
                                    {order.orderNumber}
                                </p>
                            </div>

                            <button
                                onClick={onClose}
                                aria-label={isPersian ? "بستن" : "Close"}
                                className="flex h-9 w-9 items-center justify-center rounded-xl theme-surface-secondary theme-text-secondary transition hover:bg-rose-500/10 hover:text-rose-500"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="space-y-6 p-5 md:p-6">
                            {/* Status Cards */}
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className={infoCardClass}>
                                    <div className="mb-2 flex items-center gap-2 theme-text-muted">
                                        <Clock3 size={15} />

                                        <span className="text-xs">
                                            {isPersian ? "وضعیت سفارش" : "Order Status"}
                                        </span>
                                    </div>

                                    <p className={`text-sm font-semibold ${statusColors[order.status]}`}>
                                        {statusLabels[order.status]}
                                    </p>
                                </div>

                                <div className={infoCardClass}>
                                    <div className="mb-2 flex items-center gap-2 theme-text-muted">
                                        <CreditCard size={15} />

                                        <span className="text-xs">
                                            {isPersian ? "وضعیت پرداخت" : "Payment Status"}
                                        </span>
                                    </div>

                                    <p className={`text-sm font-semibold ${paymentColors[order.paymentStatus]}`}>
                                        {paymentLabels[order.paymentStatus]}
                                    </p>
                                </div>
                            </div>

                            {/* Customer Information */}
                            <div>
                                <h4 className={sectionTitleClass}>
                                    <UserRound size={17} className={primaryIconClass} />

                                    {isPersian ? "اطلاعات مشتری" : "Customer Information"}
                                </h4>

                                <div className="space-y-3 rounded-2xl border theme-border theme-surface-secondary p-4">
                                    <p className="flex items-center gap-3 text-sm theme-text-secondary">
                                        <UserRound size={16} className={infoIconClass} />
                                        {order.customer.name}
                                    </p>

                                    <p className="flex items-center gap-3 text-sm theme-text-secondary">
                                        <Mail size={16} className={infoIconClass} />
                                        <span dir="ltr">{order.customer.email}</span>
                                    </p>

                                    <p className="flex items-center gap-3 text-sm theme-text-secondary">
                                        <Phone size={16} className={infoIconClass} />
                                        <span dir="ltr">{order.customer.phone}</span>
                                    </p>

                                    <p className="flex items-start gap-3 text-sm leading-7 theme-text-secondary">
                                        <MapPin size={16} className={`mt-1 ${infoIconClass}`} />
                                        {order.address}
                                    </p>
                                </div>
                            </div>

                            {/* Products */}
                            <div>
                                <h4 className={sectionTitleClass}>
                                    <Package size={17} className={primaryIconClass} />

                                    {isPersian ? "محصولات سفارش" : "Order Products"}
                                </h4>

                                <div className="space-y-3">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-3 rounded-xl border theme-border theme-surface-secondary p-3"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.productName}
                                                className="h-14 w-14 shrink-0 rounded-xl border theme-border object-cover"
                                            />

                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold theme-text">
                                                    {item.productName}
                                                </p>

                                                <p className="mt-1 text-xs theme-text-muted">
                                                    {isPersian ? "تعداد:" : "Quantity:"}{" "}
                                                    {formatNumber(item.quantity)}
                                                </p>
                                            </div>

                                            <p className="shrink-0 text-xs font-semibold theme-text sm:text-sm">
                                                {formatNumber(item.price)}{" "}
                                                <span className="text-[10px] theme-text-muted">
                                                    {currency}
                                                </span>
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Price Summary */}
                            <div className="rounded-2xl border theme-border theme-surface-secondary p-4">
                                <div className="mb-3 flex justify-between gap-3 text-sm theme-text-secondary">
                                    <span>
                                        {isPersian ? "مبلغ محصولات" : "Subtotal"}
                                    </span>

                                    <span className="whitespace-nowrap">
                                        {formatNumber(order.subtotal)} {currency}
                                    </span>
                                </div>

                                <div className="mb-3 flex justify-between gap-3 text-sm text-emerald-500">
                                    <span>
                                        {isPersian ? "تخفیف" : "Discount"}
                                    </span>

                                    <span className="whitespace-nowrap">
                                        {formatNumber(order.discount)} {currency}
                                    </span>
                                </div>

                                <div className="flex justify-between gap-3 border-t theme-border pt-4 text-base font-bold theme-text">
                                    <span>
                                        {isPersian ? "مبلغ نهایی" : "Total"}
                                    </span>

                                    <span className="whitespace-nowrap">
                                        {formatNumber(order.total)} {currency}
                                    </span>
                                </div>
                            </div>

                            {/* Additional Information */}
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className={infoCardClass}>
                                    <div className="mb-2 flex items-center gap-2 theme-text-muted">
                                        <CalendarDays size={15} />

                                        <span className="text-xs">
                                            {isPersian ? "تاریخ ثبت" : "Order Date"}
                                        </span>
                                    </div>

                                    <p className="text-sm theme-text">
                                        {order.createdAt}
                                    </p>
                                </div>

                                <div className={infoCardClass}>
                                    <div className="mb-2 flex items-center gap-2 theme-text-muted">
                                        <Truck size={15} />

                                        <span className="text-xs">
                                            {isPersian ? "کد رهگیری" : "Tracking Code"}
                                        </span>
                                    </div>

                                    <p className="text-sm theme-text" dir="ltr">
                                        {order.trackingCode || (
                                            <span className="theme-text-muted">
                                                {isPersian ? "ثبت نشده" : "Not registered"}
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* Completed Message */}
                            {order.status === "completed" && (
                                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm text-emerald-500">
                                    <CheckCircle2 size={18} className="shrink-0" />

                                    {isPersian
                                        ? "این سفارش با موفقیت تکمیل شده است."
                                        : "This order has been completed successfully."}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}