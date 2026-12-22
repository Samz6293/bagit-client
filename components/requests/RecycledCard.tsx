import { RequestDetails } from "@/types/request";

// "What got recycled": a line until the Operator sorts the waste, then recycled and not recycled
// kinds: "Paper and Glass", worked out once in RequestDetails; the center is left out when the Operator picked none
export default function RecycledCard({ recycling, kinds }: { recycling: RequestDetails["recycling"], kinds: string }) {
    return (
        <section className="flex flex-col gap-3 bg-background border-line p-6 rounded-card-sm">
            <h2 className="step-title">What got recycled</h2>

            {recycling ?
                <div className="flex flex-col">
                    {[
                        { label: "Recycled", text: recycling.centerName ? `${kinds}, at ${recycling.centerName}` : kinds, kg: recycling.recycledWeight },
                        { label: "Not recycled", text: recycling.notRecycledReason, kg: recycling.notRecycledWeight },
                    ].map((line) =>
                        <div key={line.label} className="flex items-center gap-3 border-t py-3">
                            <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                                <span className="text-lg leading-6 font-bold">{line.label}</span>
                                <span className="leading-5.5 font-medium text-muted-foreground wrap-anywhere">{line.text}</span>
                            </div>
                            <span className="text-lg leading-6 font-bold">{line.kg} kg</span>
                        </div>
                    )}
                </div>
                :
                <p className="text-lg leading-6.5 font-medium text-muted-foreground">You’ll see this here once your waste is sorted.</p>
            }
        </section>
    )
}
