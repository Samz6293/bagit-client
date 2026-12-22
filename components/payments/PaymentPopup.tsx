"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";
import PaymentTag from "@/components/requests/PaymentTag";
import { formatDay } from "@/lib/pickup";
import { formatPrice } from "@/lib/price";
import { Payment } from "@/types/payment";

// "6 Dec 2026, 9:14 am"
const formatDayAndTime = (date: Date) =>
    `${formatDay(date)}, ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase()}`;

// "Payment for BG-1024": everything about one payment, from View Details in Payments
// payment is null until the first View Details; closing keeps it, so the popup still shows it while it fades out
export default function PaymentPopup({ payment, open, onOpenChange }: { payment: Payment | null, open: boolean, onOpenChange: (open: boolean) => void }) {
    if (!payment) return null;

    const isPaid = payment.status === "PAID";
    // a declined card was only tried: "Tried on", "Tried with"
    const facts = [
        { label: "Transaction", value: payment.stripePaymentIntentId || "None" },
        { label: isPaid ? "Paid on" : "Tried on", value: formatDayAndTime(new Date(payment.paidAt ?? payment.createdAt)) },
        { label: isPaid ? "Paid with" : "Tried with", value: payment.method || "Card" },
        { label: "For", value: payment.description },
    ];

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Payment for ${payment.requestNumber}`}>
            <div>
                <PaymentTag status={payment.status} />
            </div>

            {/* two columns from md, as in the Pickup card */}
            <div className="grid grid-cols-1 gap-4
                md:grid-cols-2">
                {facts.map((fact) =>
                    <div key={fact.label} className="flex flex-col gap-0.5">
                        <span className="leading-5.5 font-medium text-muted-foreground">{fact.label}</span>
                        <span className="text-lg leading-6.25 font-semibold wrap-anywhere">{fact.value}</span>
                    </div>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-foreground pt-3.5">
                <span className="text-lg leading-6 font-bold">Amount</span>
                <span className="summary-total">{formatPrice(payment.amount)}</span>
            </div>

            <Link href={`/dashboard/requests/${payment.requestId}`} className={`${buttonVariants()} self-start`}>See the Request</Link>
        </Popup>
    )
}
