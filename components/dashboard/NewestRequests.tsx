import Link from "next/link";
import StatusTag from "@/components/requests/StatusTag";
import { formatDay } from "@/lib/pickup";
import { AdminStats } from "@/types/stats";

// the six newest requests on the Admin's overview, with "See all" to the Requests page
export default function NewestRequests({ requests, className }: { requests: AdminStats["newest"], className?: string }) {
    return (
        <section className={`flex flex-col bg-background border-line pt-6 px-6 pb-2 rounded-card-sm ${className}`}>
            <div className="flex items-center justify-between gap-3 pb-5">
                <h2 className="step-title">Newest requests</h2>
                <Link href="/admin/requests" className="shrink-0 text-base font-bold underline">See all</Link>
            </div>

            {requests.length === 0 ?
                <p className="border-t py-4 text-lg leading-6.5 font-medium text-muted-foreground">No requests yet.</p>
                :
                <ul>
                    {requests.map((request) =>
                        // mobile: number + name, then date and kg with the tag on the right; md: one row
                        <li key={request._id} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t py-3.5">
                            <div className="flex flex-col gap-0.5 basis-full min-w-0
                                md:flex-1 md:basis-auto">
                                <span className="text-base font-bold">{request.requestNumber}</span>
                                <span className="text-sm font-medium text-muted-foreground wrap-anywhere">{request.customerName}</span>
                            </div>
                            <span className="text-sm font-medium
                                md:w-28">{formatDay(new Date(request.createdAt))}</span>
                            <span className="flex-1 text-sm font-medium
                                md:flex-none md:w-14">{request.kg.toLocaleString("en-US")} kg</span>
                            {/* w-42: as wide as the longest tag, so the dates and kg line up from md */}
                            <div className="flex justify-end
                                md:w-42">
                                <StatusTag status={request.status} />
                            </div>
                        </li>
                    )}
                </ul>
            }
        </section>
    )
}
