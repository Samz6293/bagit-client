"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Notice from "@/components/shared/Notice";
import { authClient } from "@/lib/auth-client";

// Google's button + the "or" line under it, the same on Login and Register
export default function GoogleButton() {
    const [loading, setLoading] = useState(false);
    const [isProblem, setIsProblem] = useState(false);

    // sends the browser to Google, which sends it back to callbackURL
    // TODO: show a message when Google login fails or is cancelled (needs the Login page)
    const handleGoogle = async () => {
        setLoading(true);
        setIsProblem(false);
        try {
            const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
            if (!error) return;
        }
        catch {
            // no connection: handled below, the same as an error
        }
        setIsProblem(true);
        setLoading(false);
    };

    return (
        <>
            {isProblem && <Notice isProblem>We couldn’t reach Google. Please try again.</Notice>}

            <Button variant="outline" onClick={handleGoogle} disabled={loading} className="w-full">
                Continue with Google
            </Button>

            <div className="flex items-center gap-4 leading-5">
                <div className="flex-1 h-0.5 bg-border" />
                or
                <div className="flex-1 h-0.5 bg-border" />
            </div>
        </>
    )
}
