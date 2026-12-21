import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/dashboard/PageHead";
import Profile from "@/components/dashboard/Profile";
import ProfileFormSkeleton from "@/components/dashboard/ProfileFormSkeleton";

export const metadata: Metadata = {
    title: "Your profile | Bagit",
};

export default function OperatorProfile() {
    return (
        <>
            <PageHead heading="Your profile" intro="Customers see your name and number, so keep them right." />
            <Suspense fallback={<ProfileFormSkeleton role="operator" />}>
                <Profile role="operator" />
            </Suspense>
        </>
    )
}
