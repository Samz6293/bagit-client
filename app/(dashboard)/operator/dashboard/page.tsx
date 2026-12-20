import type { Metadata } from "next";
import { Suspense } from "react";
import FirstName from "@/components/dashboard/FirstName";
import PageHead from "@/components/dashboard/PageHead";

export const metadata: Metadata = {
    title: "Operator dashboard | Bagit",
};

export default function OperatorDashboard() {
    return (
        <PageHead heading={<>Hi <Suspense><FirstName /></Suspense></>} intro="Here are your jobs and how much you’ve collected." />
    )
}
