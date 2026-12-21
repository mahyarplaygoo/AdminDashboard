
"use client";

interface Props {
    description: string;
    isPersian: boolean;
}

export default function TicketDescription({
    description,
    isPersian,
}: Props) {
    return (
        <div className="theme-card rounded-3xl p-5">
            <h3 className="theme-text mb-3 font-bold">
                {isPersian
                    ? "توضیحات اولیه"
                    : "Initial Description"}
            </h3>

            <p className="theme-text-secondary whitespace-pre-wrap text-sm leading-7">
                {description}
            </p>
        </div>
    );
}
