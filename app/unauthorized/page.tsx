import type { Metadata } from "next";
import AuthLink from "@/components/auth/AuthLink";
import ErrorPage from "@/components/errors/ErrorPage";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Please log in | Bagit",
};

export default function Unauthorized() {
    return (
        <ErrorPage number="401" heading="Please log in first" text="You need an account to see this page. Log in and we’ll take you straight to it.">
            <AuthLink href="/login" className={buttonVariants()}>Login</AuthLink>
            <AuthLink href="/register" className={buttonVariants({ variant: "outline" })}>Register</AuthLink>
        </ErrorPage>
    )
}
