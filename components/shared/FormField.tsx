"use client";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// label + input + error message; a password field also gets a Show button
// name is what FormData reads, autoComplete lets the browser fill in saved details
// isWrong turns the border red without a message, for when a toast says what's wrong
export default function FormField({ label, name, type = "text", autoComplete, placeholder, error, isWrong = false }: { label: string, name: string, type?: string, autoComplete?: string, placeholder?: string, error?: string, isWrong?: boolean }) {
    const [isShown, setIsShown] = useState(false);
    const isPassword = type === "password";

    // on leaving the page, hide the password again (Next.js remembers "Show" too)
    useEffect(() => {
        return () => setIsShown(false);
    }, []);

    return (
        <div>
            <Label htmlFor={name}>{label}</Label>

            <div className="relative mt-2.5">
                {/* aria-invalid turns the border red; aria-describedby links the message to the field */}
                <Input id={name} name={name} type={isShown ? "text" : type} autoComplete={autoComplete} placeholder={placeholder}
                    aria-invalid={isWrong || !!error} aria-describedby={error ? `${name}-error` : undefined}
                    className={isPassword ? "pr-20" : ""} />

                {isPassword &&
                    <button type="button" onClick={() => setIsShown(!isShown)} aria-label={isShown ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 px-5.5 font-bold underline cursor-pointer
                            hover:opacity-70">
                        {isShown ? "Hide" : "Show"}
                    </button>
                }
            </div>

            {/* always here, even when empty: min-h-6 is one line, so the form doesn't move when a message appears */}
            <p id={`${name}-error`} className="min-h-6 text-destructive mt-1.5 font-semibold">{error}</p>
        </div>
    )
}
