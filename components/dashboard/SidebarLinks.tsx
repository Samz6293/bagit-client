"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardLinks, getActiveLink } from "@/lib/navlinks";
import { getAreaRole } from "@/lib/roles";

// the main links of whichever dashboard is open, with the current page highlighted
export default function SidebarLinks({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    const activeLink = getActiveLink(pathname);

    return (
        <nav className="flex flex-col gap-1.5">
            {dashboardLinks[getAreaRole(pathname)].map((link) =>
                // aria-current tells screen readers which link is the page they are on
                <Link key={link.href} href={link.href} onClick={onNavigate} aria-current={link === activeLink ? "page" : undefined}
                    className={`sidebar-link
                        ${link === activeLink ? "bg-primary text-primary-foreground font-bold" : "font-semibold hover:bg-primary/10"}`}>
                    {link.label}
                </Link>
            )}
        </nav>
    )
}
