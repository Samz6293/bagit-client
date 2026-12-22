import Link from "next/link";
import StatusTag from "@/components/requests/StatusTag";
import { formatPickupDate } from "@/lib/pickup";
import { OperatorStats } from "@/types/stats";

// the Operator's five newest jobs on their overview, with "See all" to My Jobs
// each row opens the job; the layout is NewestRequests', with the address under the name
export default function LatestJobs({ jobs, className }: { jobs: OperatorStats["latest"], className?: string }) {
    return (
        <section className={`flex flex-col bg-background border-line pt-6 px-6 pb-2 rounded-card-sm ${className}`}>
            <div className="flex items-center justify-between gap-3 pb-5">
                <h2 className="step-title">Latest jobs</h2>
                <Link href="/operator/requests" className="shrink-0 text-base font-bold underline">See all</Link>
            </div>

            {jobs.length === 0 ?
                <p className="border-t py-4 text-lg leading-6.5 font-medium text-muted-foreground">No jobs yet. The Admin will give you some soon.</p>
                :
                <ul>
                    {jobs.map((job) =>
                        <li key={job._id} className="border-t">
                            {/* mobile: number with the tag on its right, then name and address, then date and kg; md: one row */}
                            <Link href={`/operator/requests/${job._id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5
                                hover:bg-card">
                                {/* min-w-24: the number never breaks; on a narrow phone the tag drops under it instead */}
                                <div className="flex flex-col flex-1 gap-0.5 min-w-24">
                                    <span className="text-base font-bold">{job.requestNumber}</span>
                                    <span className="text-sm font-medium text-muted-foreground wrap-anywhere">{job.customerName}, {job.address}</span>
                                </div>
                                {/* order-last: under the name on phones; md:order-none puts it back in the row */}
                                <div className="flex gap-4 basis-full order-last
                                    md:contents">
                                    <span className="text-sm font-medium
                                        md:w-28">{formatPickupDate(job.pickupDate)}</span>
                                    <span className="text-sm font-medium
                                        md:w-14">{job.kg.toLocaleString("en-US")} kg</span>
                                </div>
                                <div className="flex justify-end
                                    md:w-42">
                                    <StatusTag status={job.status} />
                                </div>
                            </Link>
                        </li>
                    )}
                </ul>
            }
        </section>
    )
}
