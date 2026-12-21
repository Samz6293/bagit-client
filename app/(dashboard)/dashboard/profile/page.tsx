import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/dashboard/PageHead";
import Profile from "@/components/dashboard/Profile";
import ProfileFormSkeleton from "@/components/dashboard/ProfileFormSkeleton";

export const metadata: Metadata = {
    title: "Your profile | Bagit",
};

export default function CustomerProfile() {
    return (
        <>
            <PageHead heading="Your profile" intro="Keep this right so we can find you." />
            <Suspense fallback={<ProfileFormSkeleton role="customer" />}>
                <Profile role="customer" />
            </Suspense>
        </>
    )
}
