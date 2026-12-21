"use client";

import { useEffect, useState } from "react";
import { FallingLeaves } from "falling-leaves/react";
import { useTheme } from "@/themes/ThemeProvider";

export default function FallLeaves() {
    const { colorTheme } = useTheme();

    const [leavesEnabled, setLeavesEnabled] = useState(true);

    useEffect(() => {
        const loadLeavesSettings = () => {
            try {
                const savedSettings = localStorage.getItem("admin-settings");

                if (!savedSettings) {
                    setLeavesEnabled(true);
                    return;
                }

                const settings = JSON.parse(savedSettings);

                setLeavesEnabled(
                    settings.fallingLeavesEnabled ?? true
                );
            } catch {
                setLeavesEnabled(true);
            }
        };

        loadLeavesSettings();

        window.addEventListener(
            "admin-settings-updated",
            loadLeavesSettings
        );

        window.addEventListener("storage", loadLeavesSettings);

        return () => {
            window.removeEventListener(
                "admin-settings-updated",
                loadLeavesSettings
            );

            window.removeEventListener("storage", loadLeavesSettings);
        };
    }, []);

    if (colorTheme !== "fall" || !leavesEnabled) {
        return null;
    }

    return (
        <FallingLeaves
            fullScreen
            count={35}
            size={[16, 30]}
            speed={[0.7, 1.5]}
            wind={[-0.5, 0.8]}
            sway={[0.5, 1.5]}
            rotationSpeed={[-1.5, 1.5]}
            shapes={["maple", "oak", "ginkgo"]}
            colors={[
                "#D97706",
                "#EA580C",
                "#F59E0B",
                "#B45309",
                "#DC2626",
            ]}
            opacity={0.8}
            zIndex={35}
            respectReducedMotion
        />
    );
}