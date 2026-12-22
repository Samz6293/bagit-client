import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import CustomerOverview from "@/components/dashboard/CustomerOverview";
import FirstName from "@/components/dashboard/FirstName";
import PageHead from "@/components/dashboard/PageHead";

export const metadata: Metadata = {
    title: "Customer dashboard | Bagit",
};

export default function CustomerDashboard() {
    return (
        <>
            <PageHead heading={<>Hi <Suspense><FirstName /></Suspense></>} intro="Here’s what’s happening with your waste."
                action={<Link href="/dashboard/request-pickup" className={buttonVariants()}>Request Pickup</Link>} />
            <CustomerOverview />
        </>
    )
}
