import Link from "next/link";
import KgBars from "@/components/dashboard/KgBars";
import MonthBars from "@/components/dashboard/MonthBars";
import NewestRequests from "@/components/dashboard/NewestRequests";
import RingChart from "@/components/dashboard/RingChart";
import StatCard from "@/components/dashboard/StatCard";
import StatusCounts from "@/components/dashboard/StatusCounts";
import { AdminStats } from "@/types/stats";

// 1,036 and 8,420 kg; the money cards and bars show whole dollars, the way the design shows "$3,990"
const count = (value: number) => value.toLocaleString("en-US");
const kg = (value: number) => `${value.toLocaleString("en-US")} kg`;
const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

// "Dec" for the bar hints
const monthName = (month: string) => new Date(`${month}-15`).toLocaleDateString("en-US", { month: "short" });

// everything under the Admin's page head, once the numbers have loaded
export default function AdminOverviewBody({ stats }: { stats: AdminStats }) {
    const { totals, months } = stats;

    const cards = [
        { label: "Total customers", value: count(totals.customers) },
        { label: "Total operators", value: count(totals.operators) },
        { label: "Total requests", value: count(totals.requests) },
        { label: "Pending requests", value: count(totals.pending) },
        { label: "Scheduled pickups", value: count(totals.scheduled) },
        { label: "Completed requests", value: count(totals.completed) },
        { label: "Waste collected", value: kg(totals.collectedKg) },
        { label: "Waste recycled", value: kg(totals.recycledKg) },
        { label: "Total revenue", value: money(totals.revenue) },
    ];

    // Waste by type: the categories in their fixed order get colours 1 to 4, "Other" the grey 5
    const typeTotal = stats.byCategory.reduce((sum, row) => sum + row.kg, 0);
    const typeParts = stats.byCategory.map((row, index) => ({
        label: row.name, value: row.kg, shown: kg(row.kg), colour: (row.name === "Other" ? 5 : index + 1) as 1 | 2 | 3 | 4 | 5,
    }));

    // Recycled or not: the share of the sorted waste that was recycled; what's collected but not sorted yet is a note
    const sorted = totals.recycledKg + totals.notRecycledKg;
    const percent = sorted === 0 ? 0 : Math.round((totals.recycledKg / sorted) * 100);
    const waiting = Math.round((totals.collectedKg - sorted) * 10) / 10;

    return (
        <div className="flex flex-col gap-5">
            {/* the to-do banner, only when requests are waiting for review */}
            {totals.pending > 0 &&
                <div className="flex flex-col items-start gap-4 bg-sun text-sun-foreground py-5.5 pl-7 pr-6 rounded-card-sm
                    md:flex-row md:items-center md:gap-5">
                    <div className="flex flex-col flex-1 gap-1">
                        <h2 className="step-title">{totals.pending} {totals.pending === 1 ? "request is" : "requests are"} waiting for you</h2>
                        <p className="text-lg leading-6.5 font-medium">Approve them and choose an operator, or reject them with a reason.</p>
                    </div>
                    {/* the dark button on the yellow banner in both themes: sun-foreground is the banner's own dark green */}
                    <Link href="/admin/requests" className="shrink-0 bg-sun-foreground text-sun px-7 py-4 rounded-full text-lg leading-6 font-bold
                        hover:opacity-90">
                        Review Requests
                    </Link>
                </div>
            }

            {/* the nine number cards: one a row below 375, two on phones, three from md */}
            <div className="grid grid-cols-1 gap-2.5
                xs:grid-cols-2 md:grid-cols-3 md:gap-3">
                {cards.map((card) => <StatCard key={card.label} label={card.label} value={card.value} />)}
            </div>

            {/* the month charts: two side by side from md, the waste one across both */}
            <div className="grid grid-cols-1 gap-5
                md:grid-cols-2">
                <MonthBars title="Requests each month" months={months} values={stats.requestsByMonth} labels={stats.requestsByMonth.map(count)}
                    hint={(index) => `${count(stats.requestsByMonth[index])} requests in ${monthName(months[index])}`} />
                <MonthBars title="Revenue each month" months={months} values={stats.revenueByMonth} labels={stats.revenueByMonth.map(money)}
                    hint={(index) => `${money(stats.revenueByMonth[index])} in ${monthName(months[index])}`} />
                <MonthBars title="Waste each month, kg" months={months} values={stats.wasteByMonth} labels={stats.wasteByMonth.map(count)}
                    hint={(index) => `${kg(stats.wasteByMonth[index])} in ${monthName(months[index])}`}
                    className="md:col-span-2" />
            </div>

            {/* the two rings: side by side from xl, where each card is wide enough for the ring and its legend */}
            <div className="grid grid-cols-1 gap-5
                xl:grid-cols-2">
                <RingChart title="Waste by type" total={count(typeTotal)} unit="kg collected"
                    parts={typeParts.length > 0 ? typeParts : [{ label: "Nothing weighed yet", value: 0, shown: "0 kg", colour: 1 }]} />
                <RingChart title="Recycled or not" total={`${percent}%`} unit="recycled"
                    parts={[
                        { label: "Recycled", value: totals.recycledKg, shown: kg(totals.recycledKg), colour: 1 },
                        { label: "Not recycled", value: totals.notRecycledKg, shown: kg(totals.notRecycledKg), colour: 5 },
                    ]}
                    note={waiting > 0 ? `${kg(waiting)} is still waiting to be sorted.` : undefined} />
            </div>

            <div className="grid grid-cols-1 gap-5
                md:grid-cols-2">
                <KgBars title="Waste by area" rows={stats.byArea} empty="Nothing has been collected yet." />
                <KgBars title="Recycled at each center" rows={stats.byCenter} empty="Nothing has been recycled yet." />
            </div>

            {/* newest requests and the status counts: side by side from xl, the list twice as wide */}
            <div className="grid grid-cols-1 gap-5
                xl:grid-cols-3">
                <NewestRequests requests={stats.newest} className="xl:col-span-2" />
                <StatusCounts counts={stats.byStatus} />
            </div>
        </div>
    )
}
