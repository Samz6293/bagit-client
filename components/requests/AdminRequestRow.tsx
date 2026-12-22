import StatusTag from "@/components/requests/StatusTag";
import { formatPickupDate } from "@/lib/pickup";
import { paymentStatuses } from "@/lib/status";
import { RequestDetails } from "@/types/request";

// one request in the Admin's list; laid out like AreaRow
// mobile: number block, then date and kg with the tag on their right, then Review or Open
// md and up: one row, and the middle wrapper gets md:contents, so its parts become columns of the row itself
export default function AdminRequestRow({ request, onOpen }: { request: RequestDetails, onOpen: () => void }) {
    // weighed kg once collected, the customer's guesses before
    const kg = request.totalWeight ?? request.items.reduce((sum, item) => sum + item.estimatedWeight, 0);
    const payment = paymentStatuses.find((item) => item.value === request.paymentStatus)?.label ?? request.paymentStatus;

    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* number, customer, payment */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold">{request.requestNumber}</p>
                <p className="row-text text-muted-foreground wrap-anywhere">{request.customer.name}</p>
                {/* "Payment: unpaid": the label in lower case, as part of the sentence */}
                <p className="row-text text-muted-foreground">Payment: {payment.toLowerCase()}</p>
            </div>

            {/* date + kg, then the tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-32 md:shrink-0">
                    <p className="row-text">{formatPickupDate(request.pickupDate)}</p>
                    <p className="row-text text-muted-foreground">{kg.toLocaleString("en-US")} kg</p>
                </div>
                {/* w-42: as wide as the longest tag, "Awaiting payment", so every tag lines up on the right */}
                <div className="flex justify-end
                    md:w-42 md:shrink-0">
                    <StatusTag status={request.status} />
                </div>
            </div>

            {/* waiting requests are reviewed; every other one is only opened */}
            <button type="button" onClick={onOpen} className="self-start text-base leading-6 font-bold underline cursor-pointer
                md:self-center md:w-14 md:shrink-0 md:text-right xl:w-24">
                {request.status === "REQUESTED" ? "Review" : "Open"}
            </button>
        </li>
    )
}
