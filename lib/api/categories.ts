import { Category } from "@/types/category";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the only source of active categories: every page, section and the footer read them from here
// null: server down, empty list: no active categories
export async function getActiveCategories(): Promise<Category[] | null> {
    try {
        const res = await fetch(`${baseurl}/categories`);
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}
