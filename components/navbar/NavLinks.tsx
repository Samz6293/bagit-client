"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { dashboardPaths } from "@/lib/roles";
import { NavLink } from "@/types/nav";

export default function NavLinks({ className, links }: { className?: string, links: NavLink[] }) {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();

    // logged in: Dashboard comes last, and opens the one for this role
    const allLinks = session ? [...links, { label: "Dashboard", href: dashboardPaths[session.user.role ?? "customer"] }] : links;

    return (
        <div className={`${session ? "gap-8" : "gap-9"} ${className}`}>
            {allLinks.map((link) => {
                const isActive = pathname === link.href;

                // aria-current tells screen readers which link is the page they are on
                return (
                    <Link key={link.href} href={link.href} 
                        className={`text-lg font-semibold underline-offset-8 decoration-2
                            ${isActive && "underline"}
                            hover:underline`}>
                        {link.label}
                    </Link>
                )
            })}
        </div>
    )
}
