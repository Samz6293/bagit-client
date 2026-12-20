"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/shared/Logo";
import SidebarLinks from "@/components/dashboard/SidebarLinks";
import { logout } from "@/lib/api/auth";

// on the left from xl, and inside DashboardMenu below that
// onNavigate lets DashboardMenu close itself when a link is clicked
export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        if (await logout()) router.push("/");
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-9.5 h-full bg-hero pt-5.5 px-5 pb-6 overflow-y-auto">
            <Logo onClick={onNavigate} />

            {/* the links need the page's address, which Next.js only knows at request time on pages like requests/[id] */}
            <Suspense>
                <SidebarLinks onNavigate={onNavigate} />
            </Suspense>

            {/* bottom links */}
            <div className="flex flex-col gap-1.5 mt-auto">
                <Link href="/" onClick={onNavigate} className="sidebar-link font-semibold
                    hover:bg-primary/10">
                    Go to Home
                </Link>
                <button type="button" onClick={handleLogout} disabled={loading} className="sidebar-link font-semibold cursor-pointer
                    hover:bg-primary/10 disabled:opacity-50">
                    {loading ? "Logging out…" : "Logout"}
                </button>
            </div>
        </div>
    )
}
