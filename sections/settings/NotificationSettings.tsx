"use client";

import {
    Bell,
    Mail,
    ShoppingCart,
    CreditCard,
    Users,
    Package,
    ShieldCheck,
} from "lucide-react";

import SettingsSection from "@/components/admin/settings/SettingsSection";
import SettingsToggle from "@/components/admin/settings/SettingsToggle";

import type {
    SettingsData,
    UpdateSetting,
    SettingsText,
} from "../types/settings";

interface Props {
    settings: SettingsData;
    updateSetting: UpdateSetting;
    text: SettingsText;
}

export default function NotificationSettings({
    settings,
    updateSetting,
    text,
}: Props) {
    return (
        <SettingsSection
            title={text.notificationsTitle}
            description={text.notificationsDescription}
            icon={Bell}
        >
            <SettingsToggle
                icon={Mail}
                title={text.emailNotifications}
                description={text.emailNotificationsDescription}
                value={settings.emailNotifications}
                onChange={(v) => updateSetting("emailNotifications", v)}
            />

            <SettingsToggle
                icon={ShoppingCart}
                title={text.newOrders}
                description={text.newOrdersDescription}
                value={settings.orderNotifications}
                onChange={(v) => updateSetting("orderNotifications", v)}
            />

            <SettingsToggle
                icon={CreditCard}
                title={text.payments}
                description={text.paymentsDescription}
                value={settings.paymentNotifications}
                onChange={(v) => updateSetting("paymentNotifications", v)}
            />

            <SettingsToggle
                icon={Users}
                title={text.newUsers}
                description={text.newUsersDescription}
                value={settings.userNotifications}
                onChange={(v) => updateSetting("userNotifications", v)}
            />

            <SettingsToggle
                icon={Package}
                title={text.products}
                description={text.productsDescription}
                value={settings.productNotifications}
                onChange={(v) => updateSetting("productNotifications", v)}
            />

            <SettingsToggle
                icon={ShieldCheck}
                title={text.securityAlerts}
                description={text.securityAlertsDescription}
                value={settings.securityNotifications}
                onChange={(v) => updateSetting("securityNotifications", v)}
            />

            <SettingsToggle
                icon={Bell}
                title={text.marketing}
                description={text.marketingDescription}
                value={settings.marketingNotifications}
                onChange={(v) => updateSetting("marketingNotifications", v)}
            />
        </SettingsSection>
    );
}