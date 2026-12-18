import Logo from "@/components/shared/Logo";
import NavLinks from "@/components/navbar/NavLinks";
import ThemeToggle from "@/components/navbar/ThemeToggle";
import AuthButtons from "@/components/navbar/AuthButtons";
import MobileMenu from "@/components/navbar/MobileMenu";
import { navLinks } from "@/lib/navlinks";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 bg-hero">
            <nav className="content-box flex items-center justify-between h-19
                md:h-21 xl:h-23">
                {/* logo + links */}
                <Logo />
                <NavLinks className="hidden gap-9
                    xl:flex" links={navLinks} />

                {/* theme + auth (menu button below xl) */}
                <div className="flex items-center gap-5
                    xl:gap-6">
                    <ThemeToggle />
                    <AuthButtons className="hidden items-center gap-6
                        xl:flex" />
                    <MobileMenu className="xl:hidden" />
                </div>
            </nav>
        </header>
    )
}
