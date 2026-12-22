import type { Metadata } from "next";
import { Suspense } from "react";
import JobDetails from "@/components/jobs/JobDetails";
import RequestDetailsSkeleton from "@/components/requests/RequestDetailsSkeleton";

export const metadata: Metadata = {
    title: "Job details | Bagit",
};

// not async, like Request Details: JobDetails reads params with use() inside this <Suspense>
export default function JobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={<RequestDetailsSkeleton />}>
            <JobDetails params={params} />
        </Suspense>
    )
}
