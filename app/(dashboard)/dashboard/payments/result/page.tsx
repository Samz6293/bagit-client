import type { Metadata } from "next";
import { Suspense } from "react";
import PaymentResult from "@/components/payments/PaymentResult";

export const metadata: Metadata = {
    title: "Your payment | Bagit",
};

// PaymentResult reads ?session_id= from the address, which has to wait inside <Suspense> with cacheComponents
export default function PaymentResultPage() {
    return (
        <Suspense>
            <PaymentResult />
        </Suspense>
    )
}
