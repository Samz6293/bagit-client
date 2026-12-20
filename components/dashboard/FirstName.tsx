import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// first name of whoever is logged in, read on the server from their login cookie
export default async function FirstName() {
    // disableRefresh: only look, because a page can't send the new cookie that a longer login needs
    const session = await auth.api.getSession({ headers: await headers(), query: { disableRefresh: true } });
    return session?.user.name.split(" ")[0];
}
