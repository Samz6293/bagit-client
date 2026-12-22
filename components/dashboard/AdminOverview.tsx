"use client";
import { useEffect, useState } from "react";
import AdminOverviewBody from "@/components/dashboard/AdminOverviewBody";
import ListMessage from "@/components/dashboard/ListMessage";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import { getAdminStats } from "@/lib/api/stats";
import { AdminStats } from "@/types/stats";

// everything under the head of /admin/dashboard: it loads in the browser, because the numbers need the Admin's token
export default function AdminOverview() {
    // undefined: still loading, null: didn't load
    const [stats, setStats] = useState<AdminStats | null>();

    useEffect(() => {
        getAdminStats().then(setStats);
    }, []);

    const handleTryAgain = async () => {
        setStats(undefined);
        setStats(await getAdminStats());
    };

    if (stats === undefined) return <OverviewSkeleton />;

    if (stats === null) {
        return (
            <div className="bg-background border-line px-6 rounded-card-sm">
                <ListMessage heading="We couldn’t load the numbers" text="Check your connection and try again."
                    button={{ label: "Try Again", onClick: handleTryAgain }} />
            </div>
        )
    }

    return <AdminOverviewBody stats={stats} />
}
