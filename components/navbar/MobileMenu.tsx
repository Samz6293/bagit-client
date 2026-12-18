"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";
import ThemeToggle from "@/components/navbar/ThemeToggle";
import { navLinks } from "@/lib/navlinks";

// menu button + full-screen menu, below xl
export default function MobileMenu({ className }: { className?: string }) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    // every link closes the menu, because the layout (and this menu) stays open across pages
    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className={`cursor-pointer ${className}
                hover:opacity-70`}>
                <Menu size={38} strokeWidth={3} absoluteStrokeWidth className="-m-1.5" />
            </SheetTrigger>

            {/* bottom-0 stretches the top sheet to the full screen */}
            <SheetContent side="top" showCloseButton={false} className="bottom-0 gap-0 bg-hero border-hero shadow-none">
                {/* screen readers announce the menu by this title; sr-only hides it on screen */}
                <SheetTitle className="sr-only">Menu</SheetTitle>

                <div className="content-box flex flex-1 flex-col">
                    {/* same row as the navbar, with a close icon */}
                    <div className="flex items-center justify-between h-19
                        md:h-21">
                        <Logo onClick={handleClose} />
                        <div className="flex items-center gap-5">
                            <ThemeToggle />
                            <SheetClose aria-label="Close menu" className="cursor-pointer
                                hover:opacity-70">
                                <X size={40} strokeWidth={3} absoluteStrokeWidth className="-m-2.5" />
                            </SheetClose>
                        </div>
                    </div>

                    {/* links */}
                    <nav className="flex flex-col items-start mt-8
                        md:mt-14">
                        {navLinks.map((link) =>
                            <Link key={link.href} href={link.href} onClick={handleClose}
                                className={`heading-menu underline-offset-8 decoration-4
                                    ${pathname === link.href && "underline"}
                                    hover:underline`}>
                                {link.label}
                            </Link>
                        )}
                    </nav>

                    {/* buttons: stacked on mobile, side by side from md */}
                    <div className="flex flex-col gap-3 mt-auto mb-8
                        md:flex-row md:gap-4 md:mb-14">
                        <Link href="/register" onClick={handleClose} className={`${buttonVariants()} w-full
                            md:flex-1`}>
                            Register
                        </Link>
                        <Link href="/login" onClick={handleClose} className={`${buttonVariants({ variant: "outline" })} w-full
                            md:flex-1`}>
                            Login
                        </Link>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
