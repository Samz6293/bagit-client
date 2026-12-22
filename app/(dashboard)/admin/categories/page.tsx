import type { Metadata } from "next";
import AdminCategories from "@/components/categories/AdminCategories";

export const metadata: Metadata = {
    title: "Categories | Bagit",
};

export default function AdminCategoriesPage() {
    return <AdminCategories />
}
