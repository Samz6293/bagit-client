import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { Operator, OperatorChanges, OperatorInput } from "@/types/operator";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// every operator with their numbers, for the Admin's list; runs in the browser, because the token comes from the login there
// null: the server didn't answer, or said no
export async function getOperators(): Promise<Operator[] | null> {
    try {
        const res = await fetch(`${baseurl}/operators`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// adds an operator through our own Next.js route (app/api/operators), because Better Auth makes the login
// "saved": done; "email taken": the popup marks the Email field instead of a toast; "failed": the toast already said why
export async function addOperator(operator: OperatorInput, tryAgain: () => void): Promise<"saved" | "email taken" | "failed"> {
    try {
        const res = await fetch("/api/operators", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(operator),
        });
        const data = await res.json();

        if (res.status === 409 && data.field === "email") return "email taken";

        if (!res.ok) {
            toast.error("That didn’t save", { description: data.message || "Your changes are still here." });
            return "failed";
        }

        toast.success(`${operator.name} is added`, { description: "They can login now." });
        return "saved";
    }
    catch {
        toast.error("That didn’t save", {
            description: "Your changes are still here.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return "failed";
    }
}

// Edit Details: name, phone and photo
export async function saveOperator(id: string, changes: OperatorChanges, tryAgain: () => void) {
    try {
        const res = await fetch(`${baseurl}/operators/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(changes),
        });
        const data = await res.json();

        if (!res.ok) {
            toast.error("That didn’t save", { description: data.message || "Your changes are still here." });
            return false;
        }

        toast.success(`${changes.name} is updated`, { description: "Your changes are saved." });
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

// Turn Off and Turn On; openJobs is for the reminder that their jobs still need someone
export async function setOperatorActive(operator: Operator, isActive: boolean) {
    const action = isActive ? "turn on" : "turn off";
    try {
        const res = await fetch(`${baseurl}/operators/${operator._id}/active`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify({ isActive }),
        });
        const data = await res.json();

        if (!res.ok) {
            toast.error(`We couldn’t ${action} ${operator.name}`, { description: data.message || "Please try again." });
            return false;
        }

        const openCount = operator.openJobs.length;
        if (isActive) toast.success(`${operator.name} is on`, { description: "They can login and get jobs again." });
        else if (openCount > 0) toast.success(`${operator.name} is off`, { description: `Give their ${openCount} open ${openCount === 1 ? "job" : "jobs"} to someone else in Requests.` });
        else toast.success(`${operator.name} is off`, { description: "They can’t login or get jobs any more." });
        return true;
    }
    catch {
        toast.error(`We couldn’t ${action} ${operator.name}`, { description: "Check your connection and try again." });
        return false;
    }
}

export async function deleteOperator(id: string, name: string) {
    try {
        const res = await fetch(`${baseurl}/operators/${id}`, { method: "DELETE", headers: await authHeader() });
        const data = await res.json();

        if (!res.ok) {
            toast.error(`We couldn’t delete ${name}`, { description: data.message || "Please try again." });
            return false;
        }

        toast.success(`${name} is deleted`, { description: "Their account is gone." });
        return true;
    }
    catch {
        toast.error(`We couldn’t delete ${name}`, { description: "Check your connection and try again." });
        return false;
    }
}
