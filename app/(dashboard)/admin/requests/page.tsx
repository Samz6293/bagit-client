import type { Metadata } from "next";
import AdminRequests from "@/components/requests/AdminRequests";

export const metadata: Metadata = {
    title: "Requests | Bagit",
};

export default function AdminRequestsPage() {
    return <AdminRequests />
}
