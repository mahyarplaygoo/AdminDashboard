"use client";

import { useMemo, useState } from "react";

import type {
    UserItem,
    UserFilters,
    AddUserForm,
    UsersStatsData,
} from "@/types/user";

import { useI18n } from "@/i18n/I18nProvider";

import UsersHeader from "@/components/admin/users/UsersHeader";
import UsersStats from "@/components/admin/users/UsersStats";
import UsersFilters from "@/components/admin/users/UsersFilters";
import UsersTable from "@/components/admin/users/UsersTable";
import UserDetailsModal from "@/components/admin/users/UserDetailsModal";
import AddUserModal from "@/components/admin/users/AddUserModal";
import Pagination from "@/components/admin/users/Pagination";

type LocalizedUser = UserItem & {
    nameEn: string;
};

const initialUsers: LocalizedUser[] = [
    {
        id: 1,
        name: "علی محمدی",
        nameEn: "Ali Mohammadi",
        username: "ali_mohammadi",
        email: "ali@example.com",
        phone: "09123456789",
        role: "admin",
        status: "active",
        joinedAt: "۱۴۰۴/۰۵/۱۲",
    },
    {
        id: 2,
        name: "محمد رضایی",
        nameEn: "Mohammad Rezaei",
        username: "mohammad_r",
        email: "mohammad@example.com",
        phone: "09123456780",
        role: "user",
        status: "active",
        joinedAt: "۱۴۰۴/۰۶/۲۰",
    },
    {
        id: 3,
        name: "سارا احمدی",
        nameEn: "Sara Ahmadi",
        username: "sara_ahmadi",
        email: "sara@example.com",
        phone: "09123456781",
        role: "moderator",
        status: "inactive",
        joinedAt: "۱۴۰۴/۰۷/۰۳",
    },
    {
        id: 4,
        name: "رضا کریمی",
        nameEn: "Reza Karimi",
        username: "reza_k",
        email: "reza@example.com",
        phone: "09123456782",
        role: "user",
        status: "blocked",
        joinedAt: "۱۴۰۴/۰۸/۱۵",
    },
    {
        id: 5,
        name: "نگار حسینی",
        nameEn: "Negar Hosseini",
        username: "negar_h",
        email: "negar@example.com",
        phone: "09123456783",
        role: "user",
        status: "active",
        joinedAt: "۱۴۰۴/۰۹/۱۰",
    },
    {
        id: 6,
        name: "امیر جعفری",
        nameEn: "Amir Jafari",
        username: "amir_j",
        email: "amir@example.com",
        phone: "09123456784",
        role: "admin",
        status: "active",
        joinedAt: "۱۴۰۴/۰۹/۲۵",
    },
    {
        id: 7,
        name: "مریم موسوی",
        nameEn: "Maryam Mousavi",
        username: "maryam_m",
        email: "maryam@example.com",
        phone: "09123456785",
        role: "user",
        status: "inactive",
        joinedAt: "۱۴۰۴/۱۰/۰۱",
    },
];

const initialFilters: UserFilters = {
    search: "",
    role: "all",
    status: "all",
};

const ITEMS_PER_PAGE = 5;

export default function UsersPage() {
    const { language } = useI18n();

    const [users, setUsers] =
        useState<LocalizedUser[]>(initialUsers);

    const [filters, setFilters] =
        useState<UserFilters>(initialFilters);

    const [currentPage, setCurrentPage] = useState(1);

    const [selectedUser, setSelectedUser] =
        useState<LocalizedUser | null>(null);

    const [addModalOpen, setAddModalOpen] = useState(false);

    const isEnglish = language === "en";

    // Localized users
    const localizedUsers = useMemo(() => {
        return users.map((user) => ({
            ...user,
            name: isEnglish ? user.nameEn : user.name,
        }));
    }, [users, isEnglish]);

    const stats: UsersStatsData = useMemo(() => ({
        total: users.length,
        active: users.filter((user) => user.status === "active").length,
        blocked: users.filter((user) => user.status === "blocked").length,
        admins: users.filter((user) => user.role === "admin").length,
    }), [users]);

    const filteredUsers = useMemo(() => {
        return localizedUsers.filter((user) => {
            const search = filters.search.toLowerCase().trim();

            const matchesSearch =
                user.name.toLowerCase().includes(search) ||
                user.nameEn.toLowerCase().includes(search) ||
                user.email.toLowerCase().includes(search) ||
                user.username.toLowerCase().includes(search) ||
                user.phone.includes(search);

            const matchesRole =
                filters.role === "all" || user.role === filters.role;

            const matchesStatus =
                filters.status === "all" || user.status === filters.status;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [localizedUsers, filters]);

    const totalPages = Math.ceil(
        filteredUsers.length / ITEMS_PER_PAGE,
    );

    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE,
    );

    const handleFiltersChange = (newFilters: UserFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    const handleAddUser = (form: AddUserForm) => {
        const emailExists = users.some(
            (user) =>
                user.email.toLowerCase() ===
                form.email.trim().toLowerCase(),
        );

        const usernameExists = users.some(
            (user) =>
                user.username.toLowerCase() ===
                form.username.trim().toLowerCase(),
        );

        if (emailExists || usernameExists) {
            alert(
                emailExists
                    ? isEnglish
                        ? "This email is already registered."
                        : "این ایمیل قبلاً ثبت شده است."
                    : isEnglish
                        ? "This username is already taken."
                        : "این نام کاربری قبلاً ثبت شده است.",
            );
            return;
        }

        const newUser: LocalizedUser = {
            ...form,
            id: Date.now(),
            name: form.name.trim(),
            nameEn: form.name.trim(),
            username: form.username.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            joinedAt: new Intl.DateTimeFormat("fa-IR").format(
                new Date(),
            ),
        };

        setUsers((prev) => [newUser, ...prev]);
        setFilters(initialFilters);
        setCurrentPage(1);
        setAddModalOpen(false);
    };

    const handleToggleStatus = (user: UserItem) => {
        setUsers((prev) =>
            prev.map((item) =>
                item.id === user.id
                    ? {
                        ...item,
                        status:
                            item.status === "blocked"
                                ? "active"
                                : "blocked",
                    }
                    : item,
            ),
        );
    };

    const handleDeleteUser = (user: UserItem) => {
        const confirmed = window.confirm(
            isEnglish
                ? `Are you sure you want to delete ${user.name}?`
                : `آیا از حذف کاربر ${user.name} مطمئن هستید؟`,
        );

        if (!confirmed) return;

        setUsers((prev) =>
            prev.filter((item) => item.id !== user.id),
        );

        if (selectedUser?.id === user.id) {
            setSelectedUser(null);
        }
    };

    const handleExport = () => {
        const headers = [
            "ID",
            "Name",
            "Username",
            "Email",
            "Phone",
            "Role",
            "Status",
            "Joined At",
        ];

        const rows = filteredUsers.map((user) => [
            user.id,
            user.name,
            user.username,
            user.email,
            user.phone,
            user.role,
            user.status,
            user.joinedAt,
        ]);

        const csv = [
            headers.join(","),
            ...rows.map((row) =>
                row.map((value) =>
                    `"${String(value).replace(/"/g, '""')}"`,
                ).join(","),
            ),
        ].join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" },
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "users.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen">
            <UsersHeader
                onAddUser={() => setAddModalOpen(true)}
                onExport={handleExport}
            />

            <UsersStats stats={stats} />

            <UsersFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
            />

<UsersTable
    users={paginatedUsers}
    onView={(user) => {
        const originalUser = users.find(
            (item) => item.id === user.id
        );

        if (originalUser) {
            setSelectedUser(originalUser);
        }
    }}
    onToggleStatus={handleToggleStatus}
    onDelete={handleDeleteUser}
/>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            <UserDetailsModal
                user={selectedUser}
                onClose={() => setSelectedUser(null)}
            />

            <AddUserModal
                open={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onSubmit={handleAddUser}
            />
        </div>
    );
}