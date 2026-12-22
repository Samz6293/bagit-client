import Link from "next/link";
import LatestJobs from "@/components/dashboard/LatestJobs";
import MonthBars from "@/components/dashboard/MonthBars";
import RingChart from "@/components/dashboard/RingChart";
import StatCard from "@/components/dashboard/StatCard";
import { OperatorStats } from "@/types/stats";

// 34 and 412 kg, the same way as the Admin's overview
const count = (value: number) => value.toLocaleString("en-US");
const kg = (value: number) => `${value.toLocaleString("en-US")} kg`;

// "Dec" for the bar hints
const monthName = (month: string) => new Date(`${month}-15`).toLocaleDateString("en-US", { month: "short" });

// everything under the Operator's page head, once the numbers have loaded
export default function OperatorOverviewBody({ stats }: { stats: OperatorStats }) {
    const { totals, months } = stats;

    const cards = [
        { label: "Assigned requests", value: count(totals.assigned) },
        { label: "New requests", value: count(totals.new) },
        { label: "Scheduled pickups", value: count(totals.scheduled) },
        { label: "Collected requests", value: count(totals.collected) },
        { label: "Completed requests", value: count(totals.completed) },
        { label: "Waste collected", value: kg(totals.collectedKg) },
    ];

    // Waste by type: the same colours as the Admin's ring, by the order the categories were added
    const typeParts = stats.byCategory.map((row, index) => ({
        label: row.name, value: row.kg, shown: kg(row.kg), colour: (row.name === "Other" ? 5 : index + 1) as 1 | 2 | 3 | 4 | 5,
    }));

    return (
        <div className="flex flex-col gap-5">
            {/* the to-do banner, only when jobs wait for a date; Set Dates opens My Jobs showing only those */}
            {totals.new > 0 &&
                <div className="flex flex-col items-start gap-4 bg-sun text-sun-foreground py-5.5 pl-7 pr-6 rounded-card-sm
                    md:flex-row md:items-center md:gap-5">
                    <div className="flex flex-col flex-1 gap-1">
                        <h2 className="step-title">{totals.new} new {totals.new === 1 ? "job needs" : "jobs need"} a pickup date</h2>
                        <p className="text-lg leading-6.5 font-medium">Pick a day and time so your customers know when you’re coming.</p>
                    </div>
                    {/* the dark button on the yellow banner in both themes, as on the Admin's banner */}
                    <Link href="/operator/requests?status=APPROVED" className="shrink-0 bg-sun-foreground text-sun px-7 py-4 rounded-full text-lg leading-6 font-bold
                        hover:opacity-90">
                        Set Dates
                    </Link>
                </div>
            }

            {/* the six number cards: one a row below 375, two on phones, three from md */}
            <div className="grid grid-cols-1 gap-2.5
                xs:grid-cols-2 md:grid-cols-3 md:gap-3">
                {cards.map((card) => <StatCard key={card.label} label={card.label} value={card.value} />)}
            </div>

            {/* the two month charts, side by side from md */}
            <div className="grid grid-cols-1 gap-5
                md:grid-cols-2">
                <MonthBars title="Pickups each month" months={months} values={stats.pickupsByMonth} labels={stats.pickupsByMonth.map(count)}
                    hint={(index) => `${count(stats.pickupsByMonth[index])} pickups in ${monthName(months[index])}`} />
                <MonthBars title="Kilograms each month" months={months} values={stats.wasteByMonth} labels={stats.wasteByMonth.map(count)}
                    hint={(index) => `${kg(stats.wasteByMonth[index])} in ${monthName(months[index])}`} />
            </div>

            {/* latest jobs and the ring: side by side from xl, the list twice as wide */}
            <div className="grid grid-cols-1 gap-5
                xl:grid-cols-3">
                <LatestJobs jobs={stats.latest} className="xl:col-span-2" />
                <RingChart title="Waste by type" total={kg(totals.collectedKg)} unit="collected" isNarrow
                    parts={typeParts.length > 0 ? typeParts : [{ label: "Nothing weighed yet", value: 0, shown: "0 kg", colour: 1 }]} />
            </div>
        </div>
    )
}
