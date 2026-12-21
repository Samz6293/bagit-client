"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import ProfileMenu from "@/components/navbar/ProfileMenu";
import { authClient } from "@/lib/auth-client";
import { profilePaths } from "@/lib/roles";

// logged out: Login + Register (from xl, the open menu has them below that). Logged in: the profile menu.
export default function AuthButtons() {
    const { data: session, isPending } = authClient.useSession();

    if (session) return <ProfileMenu name={session.user.name} image={session.user.image} profileHref={profilePaths[session.user.role ?? "customer"]} />;

    return (
        // invisible until we know who this is: a logged-in user never sees Login flash, and the space is kept
        <div className={`hidden items-center gap-6
            ${isPending && "invisible"}
            xl:flex`}>
            <Link href="/login" className="text-lg font-bold underline-offset-8 decoration-2
                hover:underline">
                Login
            </Link>

            {/* buttonVariants() gives a link the main button's classes */}
            <Link href="/register" className={buttonVariants()}>
                Register
            </Link>
        </div>
    )
}
