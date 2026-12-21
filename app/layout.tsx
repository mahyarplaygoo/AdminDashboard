import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";

import { I18nProvider } from "@/i18n/I18nProvider";
import { ThemeProvider } from "@/themes/ThemeProvider";

import FallLeaves from "@/components/admin/FallLeaves";
import WinterSnow from "@/components/admin/WinterSnow";

const vazirmatn = localFont({
    src: [
        {
            path: "../public/Vazirmatn-Medium.ttf",
            weight: "500",
        },
    ],
    variable: "--font-vazirmatn",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Admin Dashboard",
    description: "Admin Management Panel",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl">
            <body className={`${vazirmatn.variable} ${inter.variable} font-sans`}>
                <ThemeProvider>
                    <I18nProvider>
                        <FallLeaves />
                        <WinterSnow />
                        {children}
                    </I18nProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}