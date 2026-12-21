import Link from "next/link";
import StatusTag from "@/components/requests/StatusTag";
import { formatDay } from "@/lib/pickup";
import { RequestListItem } from "@/types/request";

// one request in My Requests, laid out like AreaRow
// mobile: number and kinds, then date and weight with the tag on their right, then View Details
// md and up: one row, and the middle wrapper gets md:contents, so date, weight and tag become columns of the row itself
export default function MyRequestRow({ request }: { request: RequestListItem }) {
    // the weighed kg once the Operator has collected it, until then the customer's guesses added up
    const weight = request.totalWeight ?? request.items.reduce((sum, item) => sum + item.estimatedWeight, 0);

    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* number + kinds of waste */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold">{request.requestNumber}</p>
                <p className="row-text text-muted-foreground">{request.items.map((item) => item.name).join(", ")}</p>
            </div>

            {/* date and weight + tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    <p className="row-text">{formatDay(new Date(request.createdAt))}</p>
                    <p className="row-text text-muted-foreground">{weight.toLocaleString("en-US")} kg</p>
                </div>
                <div className="flex justify-end
                    md:w-41.5 md:shrink-0">
                    <StatusTag status={request.status} />
                </div>
            </div>

            <Link href={`/dashboard/requests/${request._id}`} className="self-start text-base leading-6 font-bold underline
                md:self-center md:w-24 md:shrink-0 md:text-right">
                View Details
            </Link>
        </li>
    )
}
