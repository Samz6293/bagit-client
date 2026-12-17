import Logo from "@/components/shared/Logo";
import NavLinks from "@/components/navbar/NavLinks";
import { navLinks } from "@/lib/navlinks";

export default function Navbar() {
    return (
        <header className="bg-hero">
            <nav className="content-box flex items-center justify-between h-19
                md:h-21 xl:h-23">
                {/* logo + links */}
                <Logo />
                <NavLinks className="hidden gap-9
                    xl:flex" links={navLinks} />

                {/* TODO: theme toggle, Login, Register and the menu button */}
            </nav>
        </header>
    )
}
