"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "@/components/dashboard/Sidebar";

// menu button + the sidebar sliding in from the right, below xl
export default function DashboardMenu({ className }: { className?: string }) {
    const [open, setOpen] = useState(false);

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

            <SheetContent showCloseButton={false} className="border-hero shadow-none">
                {/* screen readers announce the menu by this title; sr-only hides it on screen */}
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Sidebar onNavigate={handleClose} />

                <SheetClose aria-label="Close menu" className="absolute top-7.5 right-5 cursor-pointer
                    md:right-10
                    hover:opacity-70">
                    <X size={36} strokeWidth={2.6} absoluteStrokeWidth className="-m-1.5" />
                </SheetClose>
            </SheetContent>
        </Sheet>
    )
}
