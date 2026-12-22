import { Suspense } from "react";
import AuthButtons from "@/components/navbar/AuthButtons";
import ThemeToggle from "@/components/navbar/ThemeToggle";
import BarTitle from "@/components/dashboard/BarTitle";
import DashboardMenu from "@/components/dashboard/DashboardMenu";
import NotificationBell from "@/components/dashboard/NotificationBell";
import Logo from "@/components/shared/Logo";

// bar at the top of every dashboard page: yellow with the logo, then white with the page's name from xl
export default function DashboardBar() {
    return (
        <header className="sticky top-0 z-40 flex items-center justify-between h-19 bg-hero px-5
            md:h-21 md:px-10 xl:bg-background xl:border-b xl:px-8">
            {/* logo, or page name at xl, where the sidebar has the logo */}
            {/* below 375 the bar also holds the bell, so only the bag shows, without the word */}
            <div className="xl:hidden">
                <Logo wordClassName="hidden
                    xs:inline" />
            </div>
            <div className="hidden
                xl:block">
                <Suspense>
                    <BarTitle />
                </Suspense>
            </div>

            {/* theme + bell + profile (menu button below xl) */}
            <div className="navbar-gap flex items-center">
                <ThemeToggle />
                <NotificationBell />
                <AuthButtons />
                <DashboardMenu className="xl:hidden" />
            </div>
        </header>
    )
}
