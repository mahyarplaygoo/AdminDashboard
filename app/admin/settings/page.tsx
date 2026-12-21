"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useI18n } from "@/i18n/I18nProvider";
import { translations } from "@/i18n/translations";

import SettingsHeader from "@/components/admin/settings/SettingsHeader";
import SettingsSidebar from "@/components/admin/settings/SettingsSidebar";
import SettingsToast from "@/components/admin/settings/SettingsToast";

import GeneralSettings from "@/sections/settings/GeneralSettings";
import ProfileSettings from "@/sections/settings/ProfileSettings";
import NotificationSettings from "@/sections/settings/NotificationSettings";
import SecuritySettings from "@/sections/settings/SecuritySettings";
import AppearanceSettings from "@/sections/settings/AppearanceSettings";

import {
    defaultSettings,
    type SettingsData,
    type Tab,
    type UpdateSetting,
} from "@/types/settings";

const STORAGE_KEY = "admin-settings";
const LANGUAGE_KEY = "admin-language";
const THEME_KEY = "admin-theme";

export default function SettingsPage() {
    const { language, direction, setLanguage } = useI18n();

    const [settings, setSettings] = useState<SettingsData>(defaultSettings);
    const [activeTab, setActiveTab] = useState<Tab>("general");

    const [mounted, setMounted] = useState(false);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState("");

    const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const isPersian = language === "fa";
    const text = translations[language];

    // Apply theme
    const applyTheme = (isDark: boolean) => {
        document.documentElement.classList.toggle("light", !isDark);

        localStorage.setItem(
            THEME_KEY,
            isDark ? "dark" : "light"
        );
    };

    // Load settings
    useEffect(() => {
        try {
            const savedSettings = localStorage.getItem(STORAGE_KEY);
            const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
            const savedTheme = localStorage.getItem(THEME_KEY);

            let parsedSettings: SettingsData = {
                ...defaultSettings,
            };

            if (savedSettings) {
                parsedSettings = {
                    ...defaultSettings,
                    ...JSON.parse(savedSettings),
                };
            }

            const currentLanguage =
                savedLanguage === "fa" || savedLanguage === "en"
                    ? savedLanguage
                    : parsedSettings.language;

            const isDark =
                savedTheme === "dark" ||
                (savedTheme === null && parsedSettings.darkMode);

            parsedSettings = {
                ...parsedSettings,
                language: currentLanguage,
                darkMode: isDark,
            };

            setSettings(parsedSettings);
            setLanguage(currentLanguage);

            applyTheme(isDark);

            localStorage.setItem(LANGUAGE_KEY, currentLanguage);
        } catch (error) {
            console.error("Settings loading error:", error);

            setSettings(defaultSettings);
            applyTheme(defaultSettings.darkMode);
        } finally {
            setMounted(true);
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Toast
    const showMessage = (message: string) => {
        setToast(message);

        if (toastTimer.current) {
            clearTimeout(toastTimer.current);
        }

        toastTimer.current = setTimeout(() => {
            setToast("");
        }, 3000);
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (toastTimer.current) {
                clearTimeout(toastTimer.current);
            }
        };
    }, []);

    // Update settings
    const updateSetting: UpdateSetting = (key, value) => {
        setSettings((prev) => ({
            ...prev,
            [key]: value,
        }));

        if (key === "language") {
            const newLanguage = value as "fa" | "en";

            setLanguage(newLanguage);
            localStorage.setItem(LANGUAGE_KEY, newLanguage);
        }

        if (key === "darkMode") {
            applyTheme(value as boolean);
        }
    };

    // Save settings
    const handleSave = () => {
        setSaving(true);

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );

            localStorage.setItem(
                LANGUAGE_KEY,
                settings.language
            );

            applyTheme(settings.darkMode);

            setLanguage(settings.language);

            showMessage(
                translations[settings.language].settingsSaved
            );
        } catch (error) {
            console.error("Settings save error:", error);

            showMessage(
                translations[language].settingsError
            );
        } finally {
            window.setTimeout(() => {
                setSaving(false);
            }, 500);
        }
    };

    // Reset settings
    const handleReset = () => {
        if (!window.confirm(text.resetConfirm)) {
            return;
        }

        const resetSettings: SettingsData = {
            ...defaultSettings,
            language,
        };

        setSettings(resetSettings);

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(resetSettings)
            );

            localStorage.setItem(LANGUAGE_KEY, language);

            applyTheme(resetSettings.darkMode);

            showMessage(
                translations[language].settingsReset
            );
        } catch (error) {
            console.error("Settings reset error:", error);

            showMessage(
                translations[language].settingsError
            );
        }
    };

    // Export settings
    const handleExport = () => {
        try {
            const data = JSON.stringify(settings, null, 2);

            const blob = new Blob([data], {
                type: "application/json",
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "admin-settings.json";

            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            URL.revokeObjectURL(url);

            showMessage(
                translations[language].settingsExported
            );
        } catch (error) {
            console.error("Settings export error:", error);

            showMessage(
                translations[language].settingsError
            );
        }
    };

    // Render active section
    const renderActiveSection = () => {
        switch (activeTab) {
            case "general":
                return (
                    <GeneralSettings
                        settings={settings}
                        updateSetting={updateSetting}
                        isPersian={isPersian}
                        text={text}
                    />
                );

            case "profile":
                return (
                    <ProfileSettings
                        settings={settings}
                        updateSetting={updateSetting}
                        isPersian={isPersian}
                        direction={direction}
                        text={text}
                    />
                );

            case "notifications":
                return (
                    <NotificationSettings
                        settings={settings}
                        updateSetting={updateSetting}
                        text={text}
                    />
                );

            case "security":
                return (
                    <SecuritySettings
                        isPersian={isPersian}
                        text={text}
                        showMessage={showMessage}
                    />
                );

            case "appearance":
                return (
                    <AppearanceSettings
                        settings={settings}
                        updateSetting={updateSetting}
                        text={text}
                    />
                );

            default:
                return null;
        }
    };

    // Loading
    if (!mounted) {
        return (
            <div className="theme-bg flex min-h-[60vh] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-indigo-500 border-t-transparent" />
            </div>
        );
    }

    return (
        <div
            dir={direction}
            className="theme-bg theme-text min-h-screen space-y-8 pb-10 transition-colors duration-300"
        >
            {/* Header */}
            <SettingsHeader
                title={text.settingsTitle}
                description={text.settingsDescription}
                systemConfiguration={text.systemConfiguration}
                exportText={text.export}
                saveText={text.save}
                savingText={text.saving}
                saving={saving}
                onExport={handleExport}
                onSave={handleSave}
            />

            {/* Content */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

                {/* Sidebar */}
                <SettingsSidebar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    isPersian={isPersian}
                    text={{
                        ...text,
                        reset: text.resetSettings,
                        tabs: {
                            general: text.generalSettings,
                            profile: text.profileSettings,
                            notifications: text.notificationSettings,
                            security: text.securitySettings,
                            appearance: text.appearanceSettings,
                        },
                    }}
                    onReset={handleReset}
                />

                {/* Settings Sections */}
                <div className="min-w-0">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{
                                opacity: 0,
                                y: 12,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: -8,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                        >
                            {renderActiveSection()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Toast */}
            <SettingsToast
                message={toast}
                direction={direction}
            />
        </div>
    );
}