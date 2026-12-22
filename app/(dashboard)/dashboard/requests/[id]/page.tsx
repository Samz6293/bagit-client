import type { Metadata } from "next";
import { Suspense } from "react";
import RequestDetails from "@/components/requests/RequestDetails";
import RequestDetailsSkeleton from "@/components/requests/RequestDetailsSkeleton";

export const metadata: Metadata = {
    title: "Request details | Bagit",
};

// not async: with cacheComponents, reading params has to wait inside <Suspense>, so the rest of the page can be built ahead
// RequestDetails reads them with use(); until then the skeleton shows
export default function RequestDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={<RequestDetailsSkeleton />}>
            <RequestDetails params={params} />
        </Suspense>
    )
}
