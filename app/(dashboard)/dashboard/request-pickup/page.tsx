import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/dashboard/PageHead";
import RequestPickup from "@/components/requests/RequestPickup";
import RequestPickupSkeleton from "@/components/requests/RequestPickupSkeleton";

export const metadata: Metadata = {
    title: "Request a pickup | Bagit",
};

export default function RequestPickupPage() {
    return (
        <>
            <PageHead heading="Request a pickup" intro="Tell us what you have and when to come." />
            <Suspense fallback={<RequestPickupSkeleton />}>
                <RequestPickup />
            </Suspense>
        </>
    )
}
