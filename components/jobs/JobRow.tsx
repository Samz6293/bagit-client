import Link from "next/link";
import StatusTag from "@/components/requests/StatusTag";
import { formatPickupDate } from "@/lib/pickup";
import { RequestDetails } from "@/types/request";

// one job in My Jobs, laid out like MyRequestRow
// mobile: number, customer and kinds, then date and weight with the tag on their right, then View Details
// md and up: one row; the middle wrapper's md:contents makes date, weight and tag columns of the row itself
export default function JobRow({ job }: { job: RequestDetails }) {
    // the weighed kg once collected, until then the customer's guesses added up
    const weight = job.totalWeight ?? job.items.reduce((sum, item) => sum + item.estimatedWeight, 0);

    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* number + customer and address + kinds of waste */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold">{job.requestNumber}</p>
                <p className="row-text text-muted-foreground wrap-anywhere">{job.customer.name}, {job.address}</p>
                <p className="row-text text-muted-foreground">{job.items.map((item) => item.name).join(", ")}</p>
            </div>

            {/* pickup date and weight + tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-27.5 md:shrink-0">
                    <p className="row-text">{formatPickupDate(job.pickupDate)}</p>
                    <p className="row-text text-muted-foreground">{weight.toLocaleString("en-US")} kg</p>
                </div>
                <div className="flex justify-end
                    md:w-41.5 md:shrink-0">
                    <StatusTag status={job.status} />
                </div>
            </div>

            <Link href={`/operator/requests/${job._id}`} className="self-start text-base leading-6 font-bold underline
                md:self-center md:w-24 md:shrink-0 md:text-right">
                View Details
            </Link>
        </li>
    )
}
