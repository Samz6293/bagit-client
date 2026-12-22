import { KgRow } from "@/types/stats";

// a name and its kg on one line, then a bar as long as its share of the biggest: Waste by area, Recycled at each center
// empty: the line to show when nothing has been weighed yet
export default function KgBars({ title, rows, empty }: { title: string, rows: KgRow[], empty: string }) {
    const highest = Math.max(1, ...rows.map((row) => row.kg));

    return (
        <section className="flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm">
            <h2 className="step-title">{title}</h2>

            {rows.length === 0 ?
                <p className="text-lg leading-6.5 font-medium text-muted-foreground">{empty}</p>
                :
                <div className="flex flex-col gap-4">
                    {rows.map((row) =>
                        <div key={row.name} title={`${row.name}: ${row.kg.toLocaleString("en-US")} kg`} className="flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-base font-medium wrap-anywhere">{row.name}</span>
                                <span className="shrink-0 text-base font-bold">{row.kg.toLocaleString("en-US")} kg</span>
                            </div>
                            {/* the bar's length comes from the data, so it is an inline style */}
                            <div style={{ width: `${(row.kg / highest) * 100}%` }} className="h-2.5 bg-chart-1 rounded-full" />
                        </div>
                    )}
                </div>
            }
        </section>
    )
}
