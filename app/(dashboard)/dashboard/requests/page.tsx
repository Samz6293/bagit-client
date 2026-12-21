import type { Metadata } from "next";
import MyRequests from "@/components/requests/MyRequests";

export const metadata: Metadata = {
    title: "My requests | Bagit",
};

export default function MyRequestsPage() {
    return <MyRequests />
}
