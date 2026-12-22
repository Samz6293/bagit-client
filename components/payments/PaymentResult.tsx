"use client";
import { LoaderCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import PaidBag from "@/components/payments/PaidBag";
import ResultCard from "@/components/payments/ResultCard";
import MessageBag from "@/components/shared/MessageBag";
import { getPaymentResult } from "@/lib/api/payments";
import { formatPrice } from "@/lib/price";
import { Payment } from "@/types/payment";

// the page Stripe sends the customer back to after paying: /dashboard/payments/result?session_id=cs_...
// it never decides anything itself: the server asks Stripe, and this only shows the answer
export default function PaymentResult() {
    const sessionId = useSearchParams().get("session_id") ?? "";
    // undefined: still checking, null: the server didn't answer
    const [result, setResult] = useState<Payment | "not found" | null>();

    // check once when the page opens
    useEffect(() => {
        if (sessionId) getPaymentResult(sessionId).then(setResult);
    }, [sessionId]);

    // no session id in the address is the same as a payment we can't find
    const payment = sessionId ? result : "not found";

    const handleCheckAgain = async () => {
        setResult(undefined);
        setResult(await getPaymentResult(sessionId));
    };

    const payments = { href: "/dashboard/payments", label: "See Payments" };

    if (payment === undefined) {
        return (
            <ResultCard picture={<LoaderCircle className="size-24 text-primary animate-spin" strokeWidth={2.5} />}
                heading="Checking your payment" text="We’re asking Stripe how it went. This takes a few seconds." />
        );
    }

    if (payment === null) {
        return (
            <ResultCard picture={<MessageBag isServerDown className="size-60" />}
                heading="We can’t check your payment" text="Our server isn’t answering. If you paid, it’s safe: we’ll see it as soon as it’s back."
                button={{ label: "Try Again", onClick: handleCheckAgain }} link={{ ...payments, isSecond: true }} />
        );
    }

    if (payment === "not found") {
        return (
            <ResultCard picture={<MessageBag isServerDown={false} className="size-60" />}
                heading="We can’t find that payment" text="The link may be old. Every payment you’ve made is in Payments."
                link={{ href: "/dashboard/payments", label: "Go to Payments" }} />
        );
    }

    const request = { href: `/dashboard/requests/${payment.requestId}`, label: "See the Request" };

    if (payment.status === "PAID") {
        return (
            <ResultCard picture={<PaidBag className="size-60" />}
                heading={`${payment.requestNumber} is paid`}
                text={`${formatPrice(payment.amount)}${payment.method ? ` with your ${payment.method}` : ""}. Thank you! We’ll sort your waste next and show you what got recycled.`}
                link={request} second={payments} />
        );
    }

    // Stripe hasn't said "paid" yet: the page stays open until it does, or the customer goes back to the request
    if (payment.status === "PENDING") {
        return (
            <ResultCard picture={<MessageBag isServerDown={false} className="size-60" />}
                heading="Your payment hasn’t come through yet" text="Stripe is still working on it. Check again in a minute; you won’t be charged twice."
                button={{ label: "Check Again", onClick: handleCheckAgain }} link={{ ...request, isSecond: true }} />
        );
    }

    // a second payment for a request someone had already paid: the server gave it back at once
    if (payment.status === "REFUNDED") {
        return (
            <ResultCard picture={<MessageBag isServerDown={false} className="size-60" />}
                heading={`${payment.requestNumber} was already paid`} text="So we’ve given this payment back. It can take 5 to 10 days to show on your card."
                link={request} second={payments} />
        );
    }

    // FAILED or CANCELLED: nothing was taken, and the request still waits for a payment
    return (
        <ResultCard picture={<MessageBag isServerDown className="size-60" />}
            heading="This payment didn’t go through" text="You haven’t been charged. You can pay again from your request."
            link={{ href: request.href, label: "Go to My Request" }} />
    );
}
