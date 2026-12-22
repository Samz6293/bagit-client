import { paymentStatuses } from "@/lib/status";
import { PaymentStatus } from "@/types/request";

// a request's payment status as a tag, next to its StatusTag on Request Details; the same shape
export default function PaymentTag({ status }: { status: PaymentStatus }) {
    // same as StatusTag: an unknown status shows its raw name instead of a wrong label
    const item = paymentStatuses.find((item) => item.value === status);

    return (
        <span className={`inline-flex items-center h-8.25 px-3.5 rounded-full text-base font-bold whitespace-nowrap
            ${item ? item.tag : "bg-secondary text-secondary-foreground"}`}>
            {item ? item.label : status}
        </span>
    )
}
