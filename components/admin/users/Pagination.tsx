"use client";

import {
    ChevronRight,
    ChevronLeft,
    ChevronsRight,
    ChevronsLeft,
} from "lucide-react";

import { useI18n } from "@/i18n/I18nProvider";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    const { language, direction } = useI18n();

    const isPersian = language === "fa";

    if (totalPages <= 1) return null;

    const pages = Array.from(
        { length: totalPages },
        (_, index) => index + 1,
    );

    const formatNumber = (value: number) =>
        new Intl.NumberFormat(isPersian ? "fa-IR" : "en-US").format(value);

    const buttonClass =
        "flex h-9 w-9 items-center justify-center rounded-lg border theme-border theme-text-secondary transition hover:bg-[var(--surface-hover)] hover:theme-text disabled:cursor-not-allowed disabled:opacity-30";

    return (
        <div
            dir={direction}
            className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
            <p className="text-xs theme-text-muted">
                {isPersian ? "صفحه" : "Page"}{" "}
                <span className="font-semibold theme-text">
                    {formatNumber(currentPage)}
                </span>{" "}
                {isPersian ? "از" : "of"}{" "}
                <span className="font-semibold theme-text">
                    {formatNumber(totalPages)}
                </span>
            </p>

            <div className="flex items-center gap-1.5">
                {/* First Page */}
                <button
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(1)}
                    aria-label={isPersian ? "صفحه اول" : "First page"}
                    className={buttonClass}
                >
                    {isPersian ? (
                        <ChevronsRight size={17} />
                    ) : (
                        <ChevronsLeft size={17} />
                    )}
                </button>

                {/* Previous Page */}
                <button
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    aria-label={isPersian ? "صفحه قبل" : "Previous page"}
                    className={buttonClass}
                >
                    {isPersian ? (
                        <ChevronRight size={17} />
                    ) : (
                        <ChevronLeft size={17} />
                    )}
                </button>

                {/* Page Numbers */}
                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                        className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold transition ${
                            currentPage === page
                                ? "text-white shadow-lg"
                                : "border theme-border theme-text-secondary hover:bg-[var(--surface-hover)] hover:theme-text"
                        }`}
                        style={
                            currentPage === page
                                ? {
                                      background: "var(--primary)",
                                      boxShadow: "0 4px 14px var(--primary-soft)",
                                  }
                                : undefined
                        }
                    >
                        {formatNumber(page)}
                    </button>
                ))}

                {/* Next Page */}
                <button
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    aria-label={isPersian ? "صفحه بعد" : "Next page"}
                    className={buttonClass}
                >
                    {isPersian ? (
                        <ChevronLeft size={17} />
                    ) : (
                        <ChevronRight size={17} />
                    )}
                </button>

                {/* Last Page */}
                <button
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(totalPages)}
                    aria-label={isPersian ? "صفحه آخر" : "Last page"}
                    className={buttonClass}
                >
                    {isPersian ? (
                        <ChevronsLeft size={17} />
                    ) : (
                        <ChevronsRight size={17} />
                    )}
                </button>
            </div>
        </div>
    );
}