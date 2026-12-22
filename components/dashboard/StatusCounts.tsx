import StatusTag from "@/components/requests/StatusTag";
import { requestStatuses } from "@/lib/status";
import { AdminStats } from "@/types/stats";

// "Request status": every status in the order a request moves, its tag and how many requests are at it
export default function StatusCounts({ counts, className }: { counts: AdminStats["byStatus"], className?: string }) {
    return (
        <section className={`flex flex-col gap-4 bg-background border-line p-6 rounded-card-sm ${className}`}>
            <h2 className="step-title">Request status</h2>

            <div className="flex flex-col gap-3">
                {requestStatuses.map((item) =>
                    <div key={item.value} className="flex items-center justify-between gap-3">
                        <StatusTag status={item.value} />
                        <span className="text-lg font-bold">
                            {(counts.find((count) => count.status === item.value)?.count ?? 0).toLocaleString("en-US")}
                        </span>
                    </div>
                )}
            </div>
        </section>
    )
}
