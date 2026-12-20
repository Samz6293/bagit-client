import type { Metadata } from "next";
import { Suspense } from "react";
import FirstName from "@/components/dashboard/FirstName";
import PageHead from "@/components/dashboard/PageHead";

export const metadata: Metadata = {
    title: "Customer dashboard | Bagit",
};

export default function CustomerDashboard() {
    return (
        <PageHead heading={<>Hi <Suspense><FirstName /></Suspense></>} intro="Here’s what’s happening with your waste." />
    )
}
