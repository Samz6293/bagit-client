"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLink } from "@/types/nav";

export default function NavLinks({ className, links }: { className?: string, links: NavLink[] }) {
    const pathname = usePathname();

    return (
        <div className={className}>
            {links.map((link) => {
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
