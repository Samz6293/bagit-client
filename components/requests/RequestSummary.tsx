import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/price";

// one priced kind in the summary: "Plastic · 4 kg at $0.50 per kg · $2.00"
// kg is null while the weight isn't a number yet
export interface SummaryLine {
    id: string
    name: string
    pricePerKg: number
    kg: number | null
}

// "Check your request": what the customer filled in, the estimated price, and Send Request
// it sits inside the form, so Send Request submits it; isUploading keeps it off until every photo has its link
export default function RequestSummary({ place, when, lines, sending, isUploading, className }: { place: string, when: string, lines: SummaryLine[], sending: boolean, isUploading: boolean, className?: string }) {
    const total = lines.reduce((sum, line) => sum + (line.kg ?? 0) * line.pricePerKg, 0);

    return (
        <aside className={`flex flex-col gap-4 bg-card p-6 rounded-card-sm ${className}`}>
            <h2 className="step-title">Check your request</h2>

            {/* where + when; "Not chosen yet" until step 3 is filled in */}
            {[{ label: "Pickup address", value: place }, { label: "When", value: when }].map((info) =>
                <div key={info.label} className="flex flex-col gap-0.5">
                    <span className="leading-5.5 text-muted-foreground">{info.label}</span>
                    <span className={`text-lg leading-6.25 font-semibold wrap-anywhere
                        ${!info.value && "text-muted-foreground"}`}>
                        {info.value || "Not chosen yet"}
                    </span>
                </div>
            )}

            {/* one line per picked kind, then the total under a darker line */}
            <div className="flex flex-col">
                {lines.length === 0 &&
                    <p className="border-t py-3 leading-5.5 text-muted-foreground">Nothing picked yet.</p>
                }
                {lines.map((line) =>
                    <div key={line.id} className="flex items-center gap-3 border-t py-3">
                        <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                            <span className="text-lg leading-6 font-bold wrap-anywhere">{line.name}</span>
                            <span className="leading-5.5 text-muted-foreground">
                                {line.kg === null ? "How many kg?" : `${line.kg} kg`} at {formatPrice(line.pricePerKg)} per kg
                            </span>
                        </div>
                        <span className="text-lg leading-6 font-bold">{formatPrice((line.kg ?? 0) * line.pricePerKg)}</span>
                    </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-foreground pt-3.5">
                    <span className="text-lg leading-6 font-bold">Estimated price</span>
                    <span className="summary-total">{formatPrice(total)}</span>
                </div>
            </div>

            <p className="leading-5.75 text-muted-foreground">You only pay after we’ve weighed it, so the final price may change.</p>

            <Button type="submit" disabled={sending || isUploading} className="w-full">
                {sending && <LoaderCircle className="animate-spin" />}
                {sending ? "Sending…" : "Send Request"}
            </Button>
        </aside>
    )
}
