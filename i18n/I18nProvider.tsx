"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import type { ReactNode } from "react";
import type { Language } from "./config";

import { translations } from "./translations";

interface I18nContextType {
    language: Language;
    direction: "rtl" | "ltr";
    setLanguage: (language: Language) => void;
    t: (key: keyof typeof translations.fa) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [language, setLanguageState] = useState<Language>("en");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const savedLanguage = localStorage.getItem("admin-language");

        if (savedLanguage === "fa" || savedLanguage === "en") {
            setLanguageState(savedLanguage);
        }

        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const direction = language === "fa" ? "rtl" : "ltr";

        localStorage.setItem("admin-language", language);

        document.documentElement.lang = language;
        document.documentElement.dir = direction;

        document.body.classList.remove("font-persian", "font-english");

        document.body.classList.add(
            language === "fa" ? "font-persian" : "font-english"
        );
    }, [language, mounted]);

    const setLanguage = (newLanguage: Language) => {
        setLanguageState(newLanguage);
    };

const t = (key: keyof typeof translations.fa) => {
    const currentTranslations =
        translations[language] as typeof translations.fa;

    return currentTranslations[key];
};

    return (
        <I18nContext.Provider
            value={{
                language,
                direction: language === "fa" ? "rtl" : "ltr",
                setLanguage,
                t,
            }}
        >
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);

    if (!context) {
        throw new Error("useI18n must be used inside I18nProvider");
    }

    return context;
}