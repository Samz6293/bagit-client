"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { dashboardPaths } from "@/lib/roles";

// main button that opens the dashboard of whoever is logged in
export default function DashboardLink() {
    const { data: session } = authClient.useSession();

    return (
        <Link href={dashboardPaths[session?.user.role ?? "customer"]} className={buttonVariants()}>
            Go to Dashboard
        </Link>
    )
}
