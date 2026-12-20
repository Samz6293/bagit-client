"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AuthLink from "@/components/auth/AuthLink";
import GoogleButton from "@/components/auth/GoogleButton";
import FormField from "@/components/shared/FormField";
import { authClient } from "@/lib/auth-client";
import { getPathAfterLogin } from "@/lib/roles";
import { emailError, loginPasswordError } from "@/lib/validate";

const noErrors = { email: "", password: "" };

export default function LoginForm() {
    const router = useRouter();
    const [errors, setErrors] = useState(noErrors);
    const [isWrongLogin, setIsWrongLogin] = useState(false);
    const [loading, setLoading] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const form = formRef.current;

        return () => {
            form?.reset();
            setErrors(noErrors);
            setIsWrongLogin(false);
            setLoading(false);
        };
    }, []);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const email = String(formData.get("email")).trim();
        const password = String(formData.get("password"));

        // show every message at once, and move to the first wrong field
        const found = { email: emailError(email), password: loginPasswordError(password) };
        setErrors(found);
        setIsWrongLogin(false);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLInputElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await authClient.signIn.email({ email, password });

            if (data) {
                toast.success(`Welcome back, ${data.user.name.split(" ")[0]}`);
                // forget the redirects Next.js remembered from before login, or private links would still open Login
                router.refresh();
                router.push(getPathAfterLogin(data.user.role ?? "customer", window.location.search));
                return;
            }

            // both fields turn red, so nobody can tell which one was wrong or which emails have an account
            if (error.code === "INVALID_EMAIL_OR_PASSWORD") {
                setIsWrongLogin(true);
                toast.error("Wrong email or password", { description: "Check both and try again." });
            }
            else toast.error("We couldn’t log you in", { description: error.message || "Please try again." });
        }
        catch {
            toast.error("We couldn’t log you in", { description: "Check your connection and try again." });
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-6 bg-background py-7 px-5 rounded-card-sm
            md:p-12 md:rounded-panel xl:w-130">
            <GoogleButton />

            <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
                <FormField label="Email" name="email" type="email" autoComplete="email" placeholder="sara@example.com" error={errors.email} isWrong={isWrongLogin} />
                <FormField label="Password" name="password" type="password" autoComplete="current-password" error={errors.password} isWrong={isWrongLogin} />

                <Button type="submit" disabled={loading} className="w-full">
                    {loading && <LoaderCircle className="animate-spin" />}
                    {loading ? "Logging in…" : "Login"}
                </Button>
            </form>

            {/* register link */}
            <p className="text-lg leading-6.75 font-semibold text-center">
                New to Bagit? <AuthLink href="/register" className="underline">Register</AuthLink>
            </p>
        </div>
    )
}
