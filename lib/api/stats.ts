import { authHeader } from "@/lib/api/auth";
import { AdminStats, CustomerStats, OperatorStats } from "@/types/stats";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the Admin's overview numbers; runs in the browser, with the Admin's token
// null: the server didn't answer, or said no
export async function getAdminStats(): Promise<AdminStats | null> {
    try {
        const res = await fetch(`${baseurl}/stats/admin`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// the Operator's overview numbers, from their own jobs; null: the server didn't answer, or said no
export async function getOperatorStats(): Promise<OperatorStats | null> {
    try {
        const res = await fetch(`${baseurl}/stats/operator`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// the Customer's overview numbers, from their own requests; null: the server didn't answer, or said no
export async function getCustomerStats(): Promise<CustomerStats | null> {
    try {
        const res = await fetch(`${baseurl}/stats/customer`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}
