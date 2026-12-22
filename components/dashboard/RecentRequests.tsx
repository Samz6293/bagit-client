import Link from "next/link";
import StatusTag from "@/components/requests/StatusTag";
import { formatDay } from "@/lib/pickup";
import { CustomerStats } from "@/types/stats";

// the Customer's five newest requests on their overview, with "See all" to My Requests
// each row opens the request; laid out like LatestJobs: on phones the tag sits next to the number
export default function RecentRequests({ requests, className }: { requests: CustomerStats["recent"], className?: string }) {
    return (
        <section className={`flex flex-col bg-background border-line pt-6 px-6 pb-2 rounded-card-sm ${className}`}>
            <div className="flex items-center justify-between gap-3 pb-5">
                <h2 className="step-title">Recent requests</h2>
                <Link href="/dashboard/requests" className="shrink-0 text-base font-bold underline">See all</Link>
            </div>

            {requests.length === 0 ?
                <p className="border-t py-4 text-lg leading-6.5 font-medium text-muted-foreground">No requests yet. Ask for a pickup and it shows up here.</p>
                :
                <ul>
                    {requests.map((request) =>
                        <li key={request._id} className="border-t">
                            {/* mobile: number with the tag on its right, then the kinds, then date and kg; md: one row */}
                            <Link href={`/dashboard/requests/${request._id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5
                                hover:bg-card">
                                {/* min-w-24: the number never breaks; on a narrow phone the tag drops under it instead */}
                                <div className="flex flex-col flex-1 gap-0.5 min-w-24">
                                    <span className="text-base font-bold">{request.requestNumber}</span>
                                    <span className="text-sm font-medium text-muted-foreground wrap-anywhere">{request.kinds.join(", ")}</span>
                                </div>
                                {/* order-last: under the kinds on phones; md:contents puts them back in the row */}
                                <div className="flex gap-4 basis-full order-last
                                    md:contents">
                                    <span className="text-sm font-medium
                                        md:w-28">{formatDay(new Date(request.createdAt))}</span>
                                    <span className="text-sm font-medium
                                        md:w-14">{request.kg.toLocaleString("en-US")} kg</span>
                                </div>
                                {/* w-42: as wide as the longest tag, so the dates and kg line up from md */}
                                <div className="flex justify-end
                                    md:w-42">
                                    <StatusTag status={request.status} />
                                </div>
                            </Link>
                        </li>
                    )}
                </ul>
            }
        </section>
    )
}
