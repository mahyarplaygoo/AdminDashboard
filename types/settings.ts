import type { LucideIcon } from "lucide-react";

export type Language = "fa" | "en";

export type ThemeMode = "dark" | "light";

export type Tab =
    | "general"
    | "profile"
    | "notifications"
    | "security"
    | "appearance";

export interface SettingsData {
    language: Language;

    animations: boolean;
    snowEnabled: boolean;
    fallingLeavesEnabled: boolean;

    emailNotifications: boolean;
    orderNotifications: boolean;
    paymentNotifications: boolean;
    userNotifications: boolean;
    productNotifications: boolean;
    securityNotifications: boolean;
    marketingNotifications: boolean;

    themeMode: ThemeMode;
    compactMode: boolean;

    profileName: string;
    profileEmail: string;
    profilePhone: string;
    profileBio: string;
}

export type SettingsText = Record<string, string>;

export const defaultSettings: SettingsData = {
    language: "en",

    animations: true,
    snowEnabled: true,
    fallingLeavesEnabled: true,

    emailNotifications: true,
    orderNotifications: true,
    paymentNotifications: true,
    userNotifications: true,
    productNotifications: false,
    securityNotifications: true,
    marketingNotifications: false,

    themeMode: "dark",
    compactMode: false,

    profileName: "Administrator",
    profileEmail: "admin@example.com",
    profilePhone: "09120000000",
    profileBio: "مدیر سیستم و مسئول مدیریت فروشگاه",
};

export interface SettingsTab {
    id: Tab;
    icon: LucideIcon;
}

export type UpdateSetting = <K extends keyof SettingsData>(
    key: K,
    value: SettingsData[K]
) => void;

export interface SettingsSectionProps {
    title: string;
    description: string;
    icon: LucideIcon;
    children: React.ReactNode;
}