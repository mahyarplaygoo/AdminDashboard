export type ColorTheme =
    | "default"
    | "aqua"
    | "winter"
    | "fall"
    | "emerald"
    | "rose"
    | "midnight";

export interface ThemeOption {
    id: ColorTheme;
    name: string;
    nameFa: string;
    description: string;
    primary: string;
    secondary: string;
    background: string;
}

export const themes: ThemeOption[] = [
    {
        id: "default",
        name: "Default",
        nameFa: "پیش‌فرض",
        description: "Modern Indigo",
        primary: "#6366F1",
        secondary: "#8B5CF6",
        background: "#080B14",
    },
    {
        id: "aqua",
        name: "Aqua",
        nameFa: "اقیانوسی",
        description: "Ocean Blue",
        primary: "#06B6D4",
        secondary: "#0EA5E9",
        background: "#06131C",
    },
    {
        id: "winter",
        name: "Winter",
        nameFa: "زمستان",
        description: "Frozen Ice",
        primary: "#38BDF8",
        secondary: "#818CF8",
        background: "#0B1524",
    },
    {
        id: "fall",
        name: "Fall",
        nameFa: "پاییزی",
        description: "Autumn Colors",
        primary: "#F59E0B",
        secondary: "#EA580C",
        background: "#19110C",
    },
    {
        id: "emerald",
        name: "Emerald",
        nameFa: "زمردی",
        description: "Fresh Green",
        primary: "#10B981",
        secondary: "#22C55E",
        background: "#071710",
    },
    {
        id: "rose",
        name: "Rose",
        nameFa: "رز",
        description: "Soft Pink",
        primary: "#F43F5E",
        secondary: "#EC4899",
        background: "#190D16",
    },

];

export const DEFAULT_THEME: ColorTheme = "default";