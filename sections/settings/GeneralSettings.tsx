"use client";

import {
    Globe,
    Sparkles,
    Snowflake,
    Leaf,
} from "lucide-react";

import SettingsSection from "@/components/admin/settings/SettingsSection";
import SettingsToggle from "@/components/admin/settings/SettingsToggle";
import { SelectField } from "@/components/admin/settings/SettingsFields";

import type {
    SettingsData,
    UpdateSetting,
    SettingsText,
} from "@/types/settings";

interface Props {
    settings: SettingsData;
    updateSetting: UpdateSetting;
    isPersian: boolean;
    text: SettingsText;
}

export default function GeneralSettings({
    settings,
    updateSetting,
    text,
}: Props) {
    const updateVisualEffect = (
        key: "snowEnabled" | "fallingLeavesEnabled",
        value: boolean
    ) => {
        try {
            const savedSettings = localStorage.getItem("admin-settings");

            const currentSettings = savedSettings
                ? JSON.parse(savedSettings)
                : {};

            const updatedSettings = {
                ...currentSettings,
                [key]: value,
            };

            localStorage.setItem(
                "admin-settings",
                JSON.stringify(updatedSettings)
            );

            updateSetting(key, value);

            window.dispatchEvent(
                new Event("admin-settings-updated")
            );
        } catch (error) {
            console.error("Failed to save visual effect setting:", error);
        }
    };

    return (
        <SettingsSection
            title={text.generalTitle}
            description={text.generalDescription}
            icon={Globe}
        >
            {/* Language */}
            <SelectField
                label={text.language}
                value={settings.language}
                onChange={(value) =>
                    updateSetting("language", value as "fa" | "en")
                }
                options={[
                    {
                        value: "fa",
                        label: text.persian,
                    },
                    {
                        value: "en",
                        label: text.english,
                    },
                ]}
            />

            {/* Interface Animations */}
            <SettingsToggle
                icon={Sparkles}
                title={text.animations}
                description={text.animationsDescription}
                value={settings.animations}
                onChange={(value) =>
                    updateSetting("animations", value)
                }
            />

            {/* Snowfall */}
            <SettingsToggle
                icon={Snowflake}
                title={text.snowEnabled}
                description={text.snowDescription}
                value={settings.snowEnabled}
                onChange={(value) =>
                    updateVisualEffect("snowEnabled", value)
                }
            />

            {/* Falling Leaves */}
            <SettingsToggle
                icon={Leaf}
                title={text.fallingLeavesEnabled}
                description={text.fallingLeavesDescription}
                value={settings.fallingLeavesEnabled}
                onChange={(value) =>
                    updateVisualEffect("fallingLeavesEnabled", value)
                }
            />
        </SettingsSection>
    );
}