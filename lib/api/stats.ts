import { authHeader } from "@/lib/api/auth";
import { AdminStats } from "@/types/stats";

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
