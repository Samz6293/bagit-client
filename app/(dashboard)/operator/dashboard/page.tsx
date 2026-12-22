import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import FirstName from "@/components/dashboard/FirstName";
import OperatorOverview from "@/components/dashboard/OperatorOverview";
import PageHead from "@/components/dashboard/PageHead";

export const metadata: Metadata = {
    title: "Operator dashboard | Bagit",
};

export default function OperatorDashboard() {
    return (
        <>
            <PageHead heading={<>Hi <Suspense><FirstName /></Suspense></>} intro="Here are your jobs and how much you’ve collected."
                action={<Link href="/operator/requests" className={buttonVariants()}>See My Jobs</Link>} />
            <OperatorOverview />
        </>
    )
}
