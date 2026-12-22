"use client";
import { useEffect, useState } from "react";
import CustomerOverviewBody from "@/components/dashboard/CustomerOverviewBody";
import ListMessage from "@/components/dashboard/ListMessage";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import { getCustomerStats } from "@/lib/api/stats";
import { CustomerStats } from "@/types/stats";

// everything under the head of /dashboard: it loads in the browser, like the other overviews
export default function CustomerOverview() {
    // undefined: still loading, null: didn't load
    const [stats, setStats] = useState<CustomerStats | null>();

    useEffect(() => {
        getCustomerStats().then(setStats);
    }, []);

    const handleTryAgain = async () => {
        setStats(undefined);
        setStats(await getCustomerStats());
    };

    if (stats === undefined) return <OverviewSkeleton cardCount={6} />;

    if (stats === null) {
        return (
            <div className="bg-background border-line px-6 rounded-card-sm">
                <ListMessage heading="We couldn’t load your numbers" text="Check your connection and try again."
                    button={{ label: "Try Again", onClick: handleTryAgain }} />
            </div>
        )
    }

    return <CustomerOverviewBody stats={stats} />
}
