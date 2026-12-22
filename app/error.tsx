"use client";
import Link from "next/link";
import ErrorPage from "@/components/errors/ErrorPage";
import { Button, buttonVariants } from "@/components/ui/button";

// the 500 page: shown when any page or layout below the root breaks while it loads
// an error boundary has to run in the browser, so this file is a client component (docs: Next.js, error.js)
// retry: Next.js loads the broken part again, and shows it if it works this time
export default function Error({ retry }: { error: unknown, retry: () => void }) {
    return (
        <>
            {/* a client component can't export metadata; React puts this <title> in the page's head */}
            <title>Something broke | Bagit</title>
            <ErrorPage number="500" heading="Something broke on our side" text="It’s nothing you did. Please try again in a few minutes.">
                <Button onClick={() => retry()}>Try again</Button>
                <Link href="/" className={buttonVariants({ variant: "outline" })}>Go to Home</Link>
            </ErrorPage>
        </>
    )
}
