"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface AuthLinkProps {
    href: "/login" | "/register"
    className?: string
    children: React.ReactNode
}

// a link to Login or Register that keeps ?next=, so people still land on the page they first asked for
// useSearchParams needs Suspense; until the address is known, it's a plain link
export default function AuthLink(props: AuthLinkProps) {
    return (
        <Suspense fallback={<Link {...props} />}>
            <LinkWithNext {...props} />
        </Suspense>
    )
}

function LinkWithNext({ href, className, children }: AuthLinkProps) {
    const next = useSearchParams().get("next");

    return (
        <Link href={next ? `${href}?next=${encodeURIComponent(next)}` : href} className={className}>
            {children}
        </Link>
    )
}
