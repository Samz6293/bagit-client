"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import UserAvatar from "@/components/shared/UserAvatar";
import { logout } from "@/lib/api/auth";

// logged in: the circle (plus name and arrow at xl) opens Profile and Logout
export default function ProfileMenu({ name, image, profileHref }: { name: string, image?: string | null, profileHref: string }) {
    const router = useRouter();
    const firstName = name.split(" ")[0];

    const handleLogout = async () => {
        if (await logout()) router.push("/");
    };

    return (
        // modal={false} keeps the page scrollable while this small menu is open
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger aria-label={`${firstName}, open profile menu`} className="flex items-center gap-2.5 text-lg font-bold cursor-pointer
                hover:opacity-70">
                <UserAvatar name={name} image={image} />
                <span className="hidden max-w-32 truncate
                    xl:block">
                    {firstName}
                </span>
                {/* the negative margin hides the empty space inside the icon, like in ThemeToggle */}
                <ChevronDown size={24} strokeWidth={2.5} className="hidden -mx-1.5
                    xl:block" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" sideOffset={8}>
                {/* render makes the item a real link, with the menu item's look and keyboard keys */}
                <DropdownMenuItem render={<Link href={profileHref} />}>Profile</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
