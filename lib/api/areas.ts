import { authHeader } from "@/lib/api/auth";
import { AreaWithCounts } from "@/types/area";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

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
