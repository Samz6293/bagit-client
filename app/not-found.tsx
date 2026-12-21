import type { Metadata } from "next";
import Link from "next/link";
import ErrorPage from "@/components/errors/ErrorPage";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Page not found | Bagit",
};

// shown for any address that isn't a page, and wherever notFound() is called
export default function NotFound() {
    return (
        <ErrorPage number="404" heading="We can’t find that page" text="The link may be old, or the address may have a typing mistake.">
            <Link href="/" className={buttonVariants()}>Go to Home</Link>
            <Link href="/services" className={buttonVariants({ variant: "outline" })}>Explore Services</Link>
        </ErrorPage>
    )
}
