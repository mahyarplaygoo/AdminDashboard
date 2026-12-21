"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    DEFAULT_THEME,
    themes,
    type ColorTheme,
} from "@/themes/themes";

interface ThemeContextType {
    colorTheme: ColorTheme;
    setColorTheme: (theme: ColorTheme) => void;
    resetColorTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "admin-color-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [colorTheme, setColorThemeState] =
        useState<ColorTheme>(DEFAULT_THEME);

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        const isValidTheme = themes.some(
            (theme) => theme.id === savedTheme
        );

        if (savedTheme && isValidTheme) {
            setColorThemeState(savedTheme as ColorTheme);
        }

        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        document.documentElement.setAttribute(
            "data-color-theme",
            colorTheme
        );

        localStorage.setItem(STORAGE_KEY, colorTheme);
    }, [colorTheme, mounted]);

    const setColorTheme = (theme: ColorTheme) => {
        setColorThemeState(theme);
    };

    const resetColorTheme = () => {
        setColorThemeState(DEFAULT_THEME);
    };

    return (
        <ThemeContext.Provider
            value={{
                colorTheme,
                setColorTheme,
                resetColorTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;
}