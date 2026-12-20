import type { Metadata } from "next";
import Link from "next/link";
import DashboardLink from "@/components/auth/DashboardLink";
import ErrorPage from "@/components/errors/ErrorPage";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Access denied | Bagit",
};

export default function AccessDenied() {
    return (
        <ErrorPage number="403" heading="This page isn’t for your account" text="You’re logged in, but your account can’t open this page.">
            <DashboardLink />
            <Link href="/" className={buttonVariants({ variant: "outline" })}>Go to Home</Link>
        </ErrorPage>
    )
}
