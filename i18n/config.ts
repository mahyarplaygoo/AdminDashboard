export type Language = "fa" | "en";

export const languages = {
    fa: {
        label: "فارسی",
        direction: "rtl",
    },
    en: {
        label: "English",
        direction: "ltr",
    },
} as const;