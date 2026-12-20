"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

// shows a toast when Google sends someone back to /login?error=...
export default function GoogleError() {
    const error = useSearchParams().get("error");

    useEffect(() => {
        if (!error) return;

        // the same id means one toast, even if this effect runs twice
        const id = "google-error";
        if (error === "access_denied") toast.error("Google login was cancelled", { id, description: "Try again, or use your email." });
        // this email registered with a password; Better Auth won't join the two without proof of the email
        else if (error === "account_not_linked") toast.error("This email has a password", { id, description: "Login with your email and password instead." });
        else toast.error("Google login didn’t work", { id, description: "Please try again, or use your email." });

        // take ?error= out of the address, so a refresh doesn't show the toast again
        window.history.replaceState(null, "", "/login");
    }, [error]);

    return null;
}
