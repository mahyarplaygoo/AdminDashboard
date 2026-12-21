"use client";

import {
    Palette,
    Moon,
    Sun,
    Monitor,
} from "lucide-react";

import SettingsSection from "@/components/admin/settings/SettingsSection";
import SettingsToggle from "@/components/admin/settings/SettingsToggle";
import ThemeCard from "@/components/admin/settings/ThemeCard";
import ThemeSelector from "@/components/admin/settings/ThemeSelector";

import type {
    SettingsData,
    UpdateSetting,
    SettingsText,
} from "@/types/settings";

interface Props {
    settings: SettingsData;
    updateSetting: UpdateSetting;
    text: SettingsText;
}

export default function AppearanceSettings({
    settings,
    updateSetting,
    text,
}: Props) {
    return (
        <SettingsSection
            title={text.appearanceTitle}
            description={text.appearanceDescription}
            icon={Palette}
        >
            {/* Dark / Light Mode */}
            <div>
                <p className="mb-4 text-sm font-medium theme-text-secondary">
                    {text.theme}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ThemeCard
                        title={text.darkMode}
                        icon={Moon}
                        active={settings.themeMode === "dark"}
                        onClick={() =>
                            updateSetting("themeMode", "dark")
                        }
                    />

                    <ThemeCard
                        title={text.lightMode}
                        icon={Sun}
                        active={settings.themeMode === "light"}
                        onClick={() =>
                            updateSetting("themeMode", "light")
                        }
                    />
                </div>
            </div>

            {/* Color Themes */}
            <div className="theme-card rounded-2xl p-5">
                <div className="mb-5 flex items-center gap-2">
                    <Palette
                        size={18}
                        className="theme-primary"
                    />

                    <h3 className="text-sm font-bold theme-text">
                        {text.colorTheme}
                    </h3>
                </div>

                <ThemeSelector />
            </div>

            {/* Compact Mode */}
            <SettingsToggle
                icon={Monitor}
                title={text.compactMode}
                description={text.compactDescription}
                value={settings.compactMode}
                onChange={(value) =>
                    updateSetting("compactMode", value)
                }
            />

            {/* Animations */}
            <SettingsToggle
                icon={Palette}
                title={text.animations}
                description={text.animationsDescription}
                value={settings.animations}
                onChange={(value) =>
                    updateSetting("animations", value)
                }
            />

            {/* Preview */}
            <div className="rounded-2xl border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-4">
                <p className="text-sm font-bold theme-primary">
                    {text.preview}
                </p>

                <p className="mt-2 text-xs leading-6 theme-text-muted">
                    {text.previewDescription}
                </p>
            </div>
        </SettingsSection>
    );
}