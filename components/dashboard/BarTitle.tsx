"use client";
import { usePathname } from "next/navigation";
import { getActiveLink } from "@/lib/navlinks";
import { dashboardNames, dashboardPaths, getAreaRole } from "@/lib/roles";

// "Customer dashboard" on the overview, the sidebar link's name on every other page
export default function BarTitle() {
    const pathname = usePathname();
    const role = getAreaRole(pathname);

    return (
        <p className="text-lg font-semibold text-muted-foreground">
            {pathname === dashboardPaths[role] ? dashboardNames[role] : getActiveLink(pathname)?.label}
        </p>
    )
}
