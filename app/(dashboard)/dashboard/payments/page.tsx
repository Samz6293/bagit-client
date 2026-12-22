import type { Metadata } from "next";
import MyPayments from "@/components/payments/MyPayments";

export const metadata: Metadata = {
    title: "Your payments | Bagit",
};

export default function PaymentsPage() {
    return <MyPayments />
}
