import { headers } from "next/headers";
import ProfileForm from "@/components/dashboard/ProfileForm";
import { auth } from "@/lib/auth";
import { Role } from "@/types/user";

// reads the logged-in user's details on the server from their login cookie, then shows the form with them filled in
export default async function Profile({ role }: { role: Role }) {
    // disableRefresh: only look, because a page can't send the new cookie that a longer login needs
    const session = await auth.api.getSession({ headers: await headers(), query: { disableRefresh: true } });

    // the proxy already sends logged-out people to Login, so this only happens if the login ends mid-visit
    if (!session) return null;

    const { name, email, phone, address, image } = session.user;
    return <ProfileForm role={role} profile={{ name, email, phone, address, image }} />
}
