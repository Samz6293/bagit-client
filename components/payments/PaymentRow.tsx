import PaymentTag from "@/components/requests/PaymentTag";
import { formatDay } from "@/lib/pickup";
import { formatPrice } from "@/lib/price";
import { Payment } from "@/types/payment";

// one payment in Payments, laid out like MyRequestRow
// mobile: number, transaction and card, then date and amount with the tag on their right, then View Details
// md and up: one row, and the middle wrapper gets md:contents, so date, amount and tag become columns of the row itself
export default function PaymentRow({ payment, onView }: { payment: Payment, onView: () => void }) {
    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* number + transaction + card */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold">{payment.requestNumber}</p>
                {/* Stripe's ids are long with no spaces, so they may break anywhere on a narrow phone */}
                <p className="row-text text-muted-foreground wrap-anywhere">{payment.stripePaymentIntentId || "No transaction"}</p>
                <p className="row-text text-muted-foreground">{payment.method || "Card"}</p>
            </div>

            {/* date and amount + tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    <p className="row-text">{formatDay(new Date(payment.paidAt ?? payment.createdAt))}</p>
                    <p className="row-text text-muted-foreground">{formatPrice(payment.amount)}</p>
                </div>
                <div className="flex justify-end
                    md:w-41.5 md:shrink-0">
                    <PaymentTag status={payment.status} />
                </div>
            </div>

            <button type="button" onClick={onView} className="self-start text-base leading-6 font-bold underline cursor-pointer
                md:self-center md:w-24 md:shrink-0 md:text-right
                hover:opacity-70">
                View Details
            </button>
        </li>
    )
}
