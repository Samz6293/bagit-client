import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { Area, AreaInput, AreaWithCounts } from "@/types/area";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// active areas only, for Request Pickup's Area select; anyone can ask, so no token
// null: server down, empty list: no active areas
export async function getActiveAreas(): Promise<Area[] | null> {
    try {
        const res = await fetch(`${baseurl}/areas`);
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// every area with its counts, for the Admin's list; runs in the browser, because the token comes from the login there
// null: the server didn't answer, or said no
export async function getAllAreas(): Promise<AreaWithCounts[] | null> {
    try {
        const res = await fetch(`${baseurl}/areas/all`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// add (no id) or edit (with id) an area; one helper, because both send the same form and show the same problems
// tryAgain is what the toast's "Try Again" does: the popup sends the same form again
export async function saveArea(area: AreaInput, id: string | null, tryAgain: () => void) {
    try {
        const res = await fetch(id ? `${baseurl}/areas/${id}` : `${baseurl}/areas`, {
            method: id ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(area),
        });
        const data = await res.json();

        if (!res.ok) {
            // the server's own checks said no (a name that's taken): its message says what to fix, so no Try Again
            toast.error("That didn’t save", { description: data.message || "Your changes are still here." });
            return false;
        }

        if (id) toast.success(`${area.name} is updated`, { description: "Your changes are saved." });
        else toast.success(`${area.name} is added`, { description: area.isActive ? "Customers can pick it now." : "It stays hidden until you turn it on." });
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

export async function deleteArea(id: string, name: string) {
    try {
        const res = await fetch(`${baseurl}/areas/${id}`, { method: "DELETE", headers: await authHeader() });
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
