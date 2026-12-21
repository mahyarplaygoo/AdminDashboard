export type TicketStatus =
    | "open"
    | "in_progress"
    | "waiting"
    | "closed";

export type TicketPriority =
    | "low"
    | "medium"
    | "high"
    | "urgent";

export type TicketCategory =
    | "technical"
    | "financial"
    | "account"
    | "other";

export interface TicketUser {
    id: number;
    name: string;
    email: string;
    avatar?: string;
}

export interface Ticket {
    id: string;
    subject: string;
    description: string;
    user: TicketUser;
    category: TicketCategory;
    priority: TicketPriority;
    status: TicketStatus;
    createdAt: string;
    updatedAt: string;
    messagesCount: number;
    lastMessage: string;
}

export interface TicketMessage {
    id: number;
    ticketId: string;
    sender: "user" | "admin";
    senderName: string;
    message: string;
    createdAt: string;
    attachments?: string[];
}

export interface TicketFilters {
    search: string;
    status: TicketStatus | "all";
    priority: TicketPriority | "all";
    category: TicketCategory | "all";
}

export interface SupportStatsData {
    total: number;
    open: number;
    inProgress: number;
    waiting: number;
    closed: number;
}