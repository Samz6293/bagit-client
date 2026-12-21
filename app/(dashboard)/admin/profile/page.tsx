import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/dashboard/PageHead";
import Profile from "@/components/dashboard/Profile";
import ProfileFormSkeleton from "@/components/dashboard/ProfileFormSkeleton";

export const metadata: Metadata = {
    title: "Your profile | Bagit",
};

export default function AdminProfile() {
    return (
        <>
            <PageHead heading="Your profile" intro="Keep your details up to date." />
            <Suspense fallback={<ProfileFormSkeleton role="admin" />}>
                <Profile role="admin" />
            </Suspense>
        </>
    )
}
