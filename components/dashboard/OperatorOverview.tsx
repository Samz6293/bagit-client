"use client";
import { useEffect, useState } from "react";
import ListMessage from "@/components/dashboard/ListMessage";
import OperatorOverviewBody from "@/components/dashboard/OperatorOverviewBody";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import { getOperatorStats } from "@/lib/api/stats";
import { OperatorStats } from "@/types/stats";

// everything under the head of /operator/dashboard: it loads in the browser, like the Admin's overview
export default function OperatorOverview() {
    // undefined: still loading, null: didn't load
    const [stats, setStats] = useState<OperatorStats | null>();

    useEffect(() => {
        getOperatorStats().then(setStats);
    }, []);

    const handleTryAgain = async () => {
        setStats(undefined);
        setStats(await getOperatorStats());
    };

    if (stats === undefined) return <OverviewSkeleton cardCount={6} />;

    if (stats === null) {
        return (
            <div className="bg-background border-line px-6 rounded-card-sm">
                <ListMessage heading="We couldn’t load the numbers" text="Check your connection and try again."
                    button={{ label: "Try Again", onClick: handleTryAgain }} />
            </div>
        )
    }

    return <OperatorOverviewBody stats={stats} />
}
