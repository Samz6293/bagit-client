import PayBanner from "@/components/dashboard/PayBanner";
import RecentRequests from "@/components/dashboard/RecentRequests";
import RingChart from "@/components/dashboard/RingChart";
import StatCard from "@/components/dashboard/StatCard";
import { formatPrice } from "@/lib/price";
import { requestStatuses } from "@/lib/status";
import { CustomerStats } from "@/types/stats";

// 12 and 64 kg, the same way as the other overviews
const count = (value: number) => value.toLocaleString("en-US");
const kg = (value: number) => `${value.toLocaleString("en-US")} kg`;

// everything under the Customer's page head, once the numbers have loaded
export default function CustomerOverviewBody({ stats }: { stats: CustomerStats }) {
    const { totals } = stats;

    const cards = [
        { label: "Total requests", value: count(totals.requests) },
        { label: "Pending requests", value: count(totals.pending) },
        { label: "Scheduled pickups", value: count(totals.scheduled) },
        { label: "Completed pickups", value: count(totals.completed) },
        { label: "Waste collected", value: kg(totals.collectedKg) },
        { label: "Total paid", value: formatPrice(totals.paid) },
    ];

    // Request status: only the statuses they have, in the order a request moves, each in its family's colour
    const statusParts = requestStatuses
        .map((status) => ({ ...status, count: stats.byStatus.find((row) => row.status === status.value)?.count ?? 0 }))
        .filter((status) => status.count > 0)
        .map((status) => ({ label: status.label, value: status.count, shown: count(status.count), colour: status.chart }));

    return (
        <div className="flex flex-col gap-5">
            {stats.toPay && <PayBanner request={stats.toPay} />}

            {/* the six number cards: one a row below 375, two on phones, three from md */}
            <div className="grid grid-cols-1 gap-2.5
                xs:grid-cols-2 md:grid-cols-3 md:gap-3">
                {cards.map((card) => <StatCard key={card.label} label={card.label} value={card.value} />)}
            </div>

            {/* recent requests and the ring: side by side from xl, the list twice as wide */}
            <div className="grid grid-cols-1 gap-5
                xl:grid-cols-3">
                <RecentRequests requests={stats.recent} className="xl:col-span-2" />
                <RingChart title="Request status" total={count(totals.requests)} unit={totals.requests === 1 ? "request" : "requests"} isNarrow
                    parts={statusParts.length > 0 ? statusParts : [{ label: "No requests yet", value: 0, shown: "0", colour: 1 }]} />
            </div>
        </div>
    )
}
