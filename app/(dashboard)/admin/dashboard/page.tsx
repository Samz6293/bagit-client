import type { Metadata } from "next";
import { Suspense } from "react";
import FirstName from "@/components/dashboard/FirstName";
import PageHead from "@/components/dashboard/PageHead";

export const metadata: Metadata = {
    title: "Admin dashboard | Bagit",
};

export default function AdminDashboard() {
    return (
        <PageHead heading={<>Hi <Suspense><FirstName /></Suspense></>} intro="Here’s how Bagit is doing." />
    )
}
