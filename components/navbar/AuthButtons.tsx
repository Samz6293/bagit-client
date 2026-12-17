import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// logged out: Login + Register. The logged-in avatar and menu come with the auth branch.
export default function AuthButtons({ className }: { className?: string }) {
    return (
        <div className={className}>
            <Link href="/login" className="text-lg font-bold underline-offset-8 decoration-2
                hover:underline">
                Login
            </Link>

            {/* buttonVariants() gives a link the main button's classes */}
            <Link href="/register" className={buttonVariants()}>
                Register
            </Link>
        </div>
    )
}
