"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";
import UserAvatar from "@/components/shared/UserAvatar";
import ThemeToggle from "@/components/navbar/ThemeToggle";
import { logout } from "@/lib/api/auth";
import { authClient } from "@/lib/auth-client";
import { navLinks } from "@/lib/navlinks";
import { dashboardPaths, profilePaths } from "@/lib/roles";

// menu button + full-screen menu, below xl
export default function MobileMenu({ className }: { className?: string }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = authClient.useSession();

    // logged in: Dashboard comes first, and opens the one for this role
    const links = session ? [{ label: "Dashboard", href: dashboardPaths[session.user.role ?? "customer"] }, ...navLinks] : navLinks;

    // every link closes the menu, because the layout (and this menu) stays open across pages
    const handleClose = () => {
        setOpen(false);
    };

    const handleLogout = async () => {
        setLoading(true);
        if (await logout()) {
            handleClose();
            router.push("/");
        }
        setLoading(false);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className={`cursor-pointer ${className}
                hover:opacity-70`}>
                <Menu size={38} strokeWidth={3} absoluteStrokeWidth className="-m-1.5" />
            </SheetTrigger>

            {/* bottom-0 stretches the top sheet to the full screen; overflow-y-auto scrolls it on short phones */}
            <SheetContent side="top" showCloseButton={false} className="bottom-0 gap-0 bg-hero border-hero shadow-none overflow-y-auto">
                {/* screen readers announce the menu by this title; sr-only hides it on screen */}
                <SheetTitle className="sr-only">Menu</SheetTitle>

                <div className="content-box flex flex-1 flex-col">
                    {/* same row as the navbar, with a close icon */}
                    <div className="flex items-center justify-between h-19
                        md:h-21">
                        <Logo onClick={handleClose} />
                        <div className="navbar-gap flex items-center">
                            <ThemeToggle />
                            {session && <UserAvatar name={session.user.name} image={session.user.image} />}
                            <SheetClose aria-label="Close menu" className="cursor-pointer
                                hover:opacity-70">
                                <X size={40} strokeWidth={3} absoluteStrokeWidth className="-m-2.5" />
                            </SheetClose>
                        </div>
                    </div>

                    {/* links */}
                    <nav className="flex flex-col items-start mt-8
                        md:mt-14">
                        {links.map((link) =>
                            <Link key={link.href} href={link.href} onClick={handleClose}
                                className={`heading-menu underline-offset-8 decoration-4
                                    ${pathname === link.href && "underline"}
                                    hover:underline`}>
                                {link.label}
                            </Link>
                        )}
                    </nav>

                    {/* name + buttons at the bottom: stacked on mobile, side by side from md */}
                    <div className="flex flex-col gap-3 mt-auto pt-8 pb-8
                        md:gap-4 md:pb-14">
                        {session && <p className="text-lg font-semibold truncate">Logged in as {session.user.name.split(" ")[0]}</p>}

                        <div className="flex flex-col gap-3
                            md:flex-row md:gap-4">
                            {session ?
                                <>
                                    <Link href={profilePaths[session.user.role ?? "customer"]} onClick={handleClose} className={`${buttonVariants()} w-full
                                        md:flex-1`}>
                                        Profile
                                    </Link>
                                    <Button variant="outline" onClick={handleLogout} disabled={loading} className="w-full
                                        md:flex-1">
                                        {loading ? "Logging out…" : "Logout"}
                                    </Button>
                                </>
                                :
                                <>
                                    <Link href="/register" onClick={handleClose} className={`${buttonVariants()} w-full
                                        md:flex-1`}>
                                        Register
                                    </Link>
                                    <Link href="/login" onClick={handleClose} className={`${buttonVariants({ variant: "outline" })} w-full
                                        md:flex-1`}>
                                        Login
                                    </Link>
                                </>
                            }
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
