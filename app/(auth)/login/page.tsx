import type { Metadata } from "next";
import { Suspense } from "react";
import AuthWords from "@/components/auth/AuthWords";
import GoogleError from "@/components/auth/GoogleError";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
    title: "Login | Bagit",
};

export default function Login() {
    return (
        <>
            <AuthWords heading="Welcome back" intro="Ask for a pickup, or see how your last one is going." />
            <LoginForm />

            {/* useSearchParams needs Suspense, because the address is only known in the browser */}
            <Suspense>
                <GoogleError />
            </Suspense>
        </>
    )
}
