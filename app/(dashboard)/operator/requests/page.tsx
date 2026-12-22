import type { Metadata } from "next";
import { Suspense } from "react";
import ListSkeleton from "@/components/dashboard/ListSkeleton";
import MyJobs from "@/components/jobs/MyJobs";

export const metadata: Metadata = {
    title: "My jobs | Bagit",
};

// not async, like Request Details: MyJobs reads searchParams with use() inside this <Suspense>
export default function MyJobsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    return (
        <Suspense fallback={<ListSkeleton />}>
            <MyJobs searchParams={searchParams} />
        </Suspense>
    )
}
