"use client";
import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

// Google's button + the "or" line under it, the same on Login and Register
export default function GoogleButton() {
    const [loading, setLoading] = useState(false);

    // sends the browser to Google, which sends it back to callbackURL: our proxy then opens the right page for their role
    // or to errorCallbackURL with ?error=... (GoogleError.tsx shows that message)
    const handleGoogle = async () => {
        setLoading(true);
        try {
            const { error } = await authClient.signIn.social({ provider: "google", callbackURL: `/login${window.location.search}`, errorCallbackURL: "/login" });
            if (!error) return;
            toast.error("We couldn’t open Google", { description: "Please try again, or use your email." });
        }
        catch {
            toast.error("We couldn’t open Google", { description: "Check your connection and try again." });
        }
        setLoading(false);
    };

    return (
        <>
            <Button variant="outline" onClick={handleGoogle} disabled={loading} className="w-full px-3">
                {/* alt is empty because the text already says Google */}
                {/* min-w-0 lets the logo shrink away when the button is too narrow for both, on 280 phones */}
                <Image src="/google.svg" alt="" width={20} height={20} className="min-w-0" />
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
