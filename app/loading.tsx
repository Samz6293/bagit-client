import LoadingBag from "@/components/shared/LoadingBag";

// the app loading screen: Next.js shows it while a page that has no skeleton of its own is still on its way
// pages with their own skeletons (dashboards, lists) show those instead
export default function Loading() {
    return (
        <div role="status" className="flex flex-col flex-1 items-center justify-center gap-5 min-h-dvh bg-hero p-6">
            <LoadingBag />
            <p className="loading-text font-semibold">Just a second…</p>
        </div>
    )
}
