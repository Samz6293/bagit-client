"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import GoogleButton from "@/components/auth/GoogleButton";
import FormField from "@/components/shared/FormField";
import Notice from "@/components/shared/Notice";
import { authClient } from "@/lib/auth-client";
import { emailError, minPasswordLength, nameError, passwordError, phoneError } from "@/lib/validate";

const noErrors = { name: "", email: "", phone: "", password: "" };

export default function RegisterForm() {
    const router = useRouter();
    const [errors, setErrors] = useState(noErrors);
    const [problem, setProblem] = useState("");
    const [loading, setLoading] = useState(false);
    const [isRegistered, setIsRegistered] = useState(false);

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
        setProblem("");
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
                router.push("/dashboard");
                return;
            }

            if (error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
                setErrors({ ...noErrors, email: "Already in use. Login instead." });
                form.querySelector<HTMLInputElement>("#email")?.focus();
            }
            else setProblem(error.message || "We couldn't register you. Please try again.");
        }
        catch {
            setProblem("We couldn't reach the server. Check your connection and try again.");
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-6 bg-background py-7 px-5 rounded-card-sm
            md:p-12 md:rounded-panel xl:w-130">
            <GoogleButton />

            {/* noValidate: our own messages instead of the browser's */}
            {/* gap-3, not gap-6: every field already has an empty line under it for its message */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <FormField label="Full name" name="name" autoComplete="name" placeholder="Sara Ahmed" error={errors.name} />
                <FormField label="Email" name="email" type="email" autoComplete="email" placeholder="sara@example.com" error={errors.email} />
                <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+00 000 000 000" error={errors.phone} />
                <FormField label={`Password (at least ${minPasswordLength} characters)`} name="password" type="password" autoComplete="new-password" error={errors.password} />

                {/* next to the button, so it's on screen when it appears */}
                {problem && <Notice isProblem>{problem}</Notice>}
                {isRegistered && <Notice>You’re registered. Taking you to your dashboard…</Notice>}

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
                Already have an account? <Link href="/login" className="underline">Login</Link>
            </p>
        </div>
    )
}
