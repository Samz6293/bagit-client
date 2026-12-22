import DashboardBar from "@/components/dashboard/DashboardBar";
import Sidebar from "@/components/dashboard/Sidebar";
import AskBagit from "@/components/chat/AskBagit";

// every dashboard page, for all three roles: sidebar on the left from xl, bar on top, page below it
export default function DashboardLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex flex-1">
            {/* sticky and as tall as the screen, so Logout stays in view on long pages */}
            <aside className="hidden sticky top-0 shrink-0 w-64 h-dvh
                xl:block">
                <Sidebar />
            </aside>

            {/* min-w-0 lets this column get narrower than a wide table inside it */}
            <div className="flex flex-col flex-1 min-w-0">
                <DashboardBar />
                <main className="flex flex-col flex-1 gap-5 pt-7 px-5 pb-12
                    md:gap-6 md:pt-9 md:px-10 md:pb-16 xl:px-8">
                    {children}
                </main>
            </div>

            <AskBagit />
        </div>
    )
}
