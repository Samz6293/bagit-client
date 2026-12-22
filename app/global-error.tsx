"use client";
import { Figtree, League_Spartan } from "next/font/google";
import { ThemeProvider } from "next-themes";
import ErrorPage from "@/components/errors/ErrorPage";
import { Button, buttonVariants } from "@/components/ui/button";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const leagueSpartan = League_Spartan({ variable: "--font-league-spartan", subsets: ["latin"] });

// the 500 page for when the root layout itself breaks; it replaces that layout, so it brings its own <html>, fonts and theme
// a plain <a>, not <Link>: after this kind of error a full page load is the safe way back
export default function GlobalError({ retry }: { error: unknown, retry: () => void }) {
    return (
        <html lang="en" className={`${figtree.variable} ${leagueSpartan.variable} h-full antialiased`} suppressHydrationWarning>
            <body className="min-h-full flex flex-col">
                <ThemeProvider attribute="class" disableTransitionOnChange>
                    <title>Something broke | Bagit</title>
                    <ErrorPage number="500" heading="Something broke on our side" text="It’s nothing you did. Please try again in a few minutes.">
                        <Button onClick={() => retry()}>Try again</Button>
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full page load on purpose, see above */}
                        <a href="/" className={buttonVariants({ variant: "outline" })}>Go to Home</a>
                    </ErrorPage>
                </ThemeProvider>
            </body>
        </html>
    )
}
