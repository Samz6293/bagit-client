import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

// the header every private request to our server needs: headers: await authHeader()
// logged out: no header, so the server answers 401
export async function authHeader(): Promise<Record<string, string>> {
    const { data } = await authClient.token();
    if (!data) return {};
    return { Authorization: `Bearer ${data.token}` };
}

// used by the profile menu and the open menu
export async function logout() {
    try {
        const { error } = await authClient.signOut();

        if (error) {
            toast.error("We couldn’t log you out", { description: error.message || "Please try again." });
            return false;
        }

        toast.success("You’re logged out", { description: "See you at the next pickup." });
        return true;
    }
    catch {
        toast.error("We couldn’t log you out", { description: "Check your connection and try again." });
        return false;
    }
}
