"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AuthLink from "@/components/auth/AuthLink";
import GoogleButton from "@/components/auth/GoogleButton";
import FormField from "@/components/shared/FormField";
import { authClient } from "@/lib/auth-client";
import { getPathAfterLogin } from "@/lib/roles";
import { emailError, minPasswordLength, nameError, passwordError, phoneError } from "@/lib/validate";

const noErrors = { name: "", email: "", phone: "", password: "" };

export default function RegisterForm() {
    const router = useRouter();
    const [errors, setErrors] = useState(noErrors);
    const [loading, setLoading] = useState(false);
    const [isRegistered, setIsRegistered] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    // only after registering: someone who opens the Terms halfway comes back to what they typed
    useEffect(() => {
        if (!isRegistered) return;
        const form = formRef.current;

        return () => {
            form?.reset();
            setIsRegistered(false);
            setLoading(false);
        };
    }, [isRegistered]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim();
        const phone = String(formData.get("phone")).trim();
        const password = String(formData.get("password"));

        // show every message at once, and move to the first wrong field
        const found = { name: nameError(name), email: emailError(email), phone: phoneError(phone), password: passwordError(password) };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLInputElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setLoading(true);
        try {
            const { error } = await authClient.signUp.email({ name, email, phone, password });

            if (!error) {
                setIsRegistered(true);
                toast.success("You’re registered", { description: "Taking you to your dashboard…" });
                // forget the redirects Next.js remembered from before login, or private links would still open Login
                router.refresh();
                router.push(getPathAfterLogin("customer", window.location.search));
                return;
            }

            if (error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
                setErrors({ ...noErrors, email: "Already in use. Login instead." });
                form.querySelector<HTMLInputElement>("#email")?.focus();
            }
            else toast.error("We couldn’t register you", { description: error.message || "Please try again." });
        }
        catch {
            toast.error("We couldn’t register you", { description: "Check your connection and try again." });
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-6 bg-background py-7 px-5 rounded-card-sm
            md:p-12 md:rounded-panel xl:w-130">
            <GoogleButton />

            {/* noValidate: our own messages instead of the browser's */}
            {/* gap-3, not gap-6: every field already has an empty line under it for its message */}
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <FormField label="Full name" name="name" autoComplete="name" placeholder="Sara Ahmed" error={errors.name} />
                <FormField label="Email" name="email" type="email" autoComplete="email" placeholder="sara@example.com" error={errors.email} />
                <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+00 000 000 000" error={errors.phone} />
                <FormField label={`Password (at least ${minPasswordLength} characters)`} name="password" type="password" autoComplete="new-password" error={errors.password} />

                <Button type="submit" disabled={loading} className="w-full">
                    {loading && <LoaderCircle className="animate-spin" />}
                    {loading ? "Registering…" : "Register"}
                </Button>
            </form>

            {/* small print + login link */}
            <p className="text-muted-foreground text-center">
                By registering you agree to our <Link href="/terms" className="underline">Terms and Conditions</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
            </p>
            <p className="text-lg leading-6.75 font-semibold text-center">
                Already have an account? <AuthLink href="/login" className="underline">Login</AuthLink>
            </p>
        </div>
    )
}
