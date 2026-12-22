import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { Center, CenterInput, CenterWithTotals } from "@/types/center";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the active centers, for the Operator's recycling form; null: the server didn't answer, or said no
export async function getActiveCenters(): Promise<Center[] | null> {
    try {
        const res = await fetch(`${baseurl}/centers`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// every center with its totals, for the Admin's list; runs in the browser, with the Admin's token
// null: the server didn't answer, or said no
export async function getAllCenters(): Promise<CenterWithTotals[] | null> {
    try {
        const res = await fetch(`${baseurl}/centers/all`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// add (no id) or edit (with id) a center; the same shape as saveArea
export async function saveCenter(center: CenterInput, id: string | null, tryAgain: () => void) {
    try {
        const res = await fetch(id ? `${baseurl}/centers/${id}` : `${baseurl}/centers`, {
            method: id ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(center),
        });
        const data = await res.json();

        if (!res.ok) {
            toast.error("That didn’t save", { description: data.message || "Your changes are still here." });
            return false;
        }

        if (id) toast.success(`${center.name} is updated`, { description: "Your changes are saved." });
        else toast.success(`${center.name} is added`, { description: center.isActive ? "Operators can pick it now." : "It stays hidden until you turn it on." });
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

export async function deleteCenter(id: string, name: string) {
    try {
        const res = await fetch(`${baseurl}/centers/${id}`, { method: "DELETE", headers: await authHeader() });
        const data = await res.json();

        if (!res.ok) {
            toast.error(`We couldn’t delete ${name}`, { description: data.message || "Please try again." });
            return false;
        }

        toast.success(`${name} is deleted`, { description: "Operators can’t pick it any more." });
        return true;
    }
    catch {
        toast.error(`We couldn’t delete ${name}`, { description: "Check your connection and try again." });
        return false;
    }
}
