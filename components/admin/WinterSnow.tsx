"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";
import { useTheme } from "@/themes/ThemeProvider";

export default function WinterSnow() {
    const { colorTheme } = useTheme();
    const [snowEnabled, setSnowEnabled] = useState(true);

    useEffect(() => {
        const loadSnowSettings = () => {
            try {
                const savedSettings = localStorage.getItem("admin-settings");

                if (!savedSettings) {
                    setSnowEnabled(true);
                    return;
                }

                const settings = JSON.parse(savedSettings);

                setSnowEnabled(settings.snowEnabled ?? true);
            } catch {
                setSnowEnabled(true);
            }
        };

        loadSnowSettings();

        window.addEventListener(
            "admin-settings-updated",
            loadSnowSettings
        );

        window.addEventListener("storage", loadSnowSettings);

        return () => {
            window.removeEventListener(
                "admin-settings-updated",
                loadSnowSettings
            );

            window.removeEventListener("storage", loadSnowSettings);
        };
    }, []);

    if (colorTheme !== "winter" || !snowEnabled) {
        return null;
    }

    return (
        <Snowfall
            color="#FFFFFF"
            snowflakeCount={120}
            radius={[1, 4]}
            speed={[0.5, 2]}
            wind={[-0.5, 1.5]}
            opacity={[0.3, 0.9]}
            rotationSpeed={[-1, 1]}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                pointerEvents: "none",
                zIndex: 35,
                background: "transparent",
            }}
        />
    );
}