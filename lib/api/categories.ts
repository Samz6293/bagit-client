import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { formatPrice } from "@/lib/price";
import { Category, CategoryInput, CategoryWithCount } from "@/types/category";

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

// every category with its request count, for the Admin's list; runs in the browser, with the Admin's token
// null: the server didn't answer, or said no
export async function getAllCategories(): Promise<CategoryWithCount[] | null> {
    try {
        const res = await fetch(`${baseurl}/categories/all`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// add (no id) or edit (with id) a category; Turn Off sends the same category with isActive false
// before: the category as it was, so the toast can say what changed
export async function saveCategory(category: CategoryInput, before: CategoryWithCount | null, tryAgain: () => void) {
    try {
        const res = await fetch(before ? `${baseurl}/categories/${before._id}` : `${baseurl}/categories`, {
            method: before ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(category),
        });
        const data = await res.json();

        if (!res.ok) {
            // the server's own checks said no (a name that's taken): its message says what to fix, so no Try Again
            toast.error("That didn’t save", { description: data.message || "Your changes are still here." });
            return false;
        }

        if (!before) toast.success(`${category.name} is added`, { description: category.isActive ? "Customers can pick it now." : "It stays hidden until you turn it on." });
        else if (before.isActive && !category.isActive) toast.success(`${category.name} is turned off`, { description: "Customers can’t pick it any more." });
        else if (!before.isActive && category.isActive) toast.success(`${category.name} is turned on`, { description: "Customers can pick it now." });
        else if (before.pricePerKg !== category.pricePerKg) toast.success(`${category.name} is updated`, { description: `It’s now ${formatPrice(category.pricePerKg)} per kg.` });
        else toast.success(`${category.name} is updated`, { description: "Your changes are saved." });
        return true;
    }
    catch {
        toast.error("That didn’t save", {
            description: "Your changes are still here.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return false;
    }
}

export async function deleteCategory(id: string, name: string) {
    try {
        const res = await fetch(`${baseurl}/categories/${id}`, { method: "DELETE", headers: await authHeader() });
        const data = await res.json();

        if (!res.ok) {
            toast.error(`We couldn’t delete ${name}`, { description: data.message || "Please try again." });
            return false;
        }

        toast.success(`${name} is deleted`, { description: "Customers can’t pick it any more." });
        return true;
    }
    catch {
        toast.error(`We couldn’t delete ${name}`, { description: "Check your connection and try again." });
        return false;
    }
}
