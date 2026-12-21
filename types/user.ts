export type UserRole = "admin" | "user" | "moderator";

export type UserStatus = "active" | "inactive" | "blocked";

export interface UserItem {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    role: UserRole;
    status: UserStatus;
    joinedAt: string;
    avatar?: string;
}

export interface UserFilters {
    search: string;
    role: UserRole | "all";
    status: UserStatus | "all";
}

export interface AddUserForm {
    name: string;
    username: string;
    email: string;
    phone: string;
    role: UserRole;
    status: UserStatus;
}

export interface UsersStatsData {
    total: number;
    active: number;
    blocked: number;
    admins: number;
}