import { formatPrice, minimumFee, toFinalPrice } from "@/lib/price";
import { RequestDetails } from "@/types/request";

// "Weight and price": one line per kind, then the total
// before weighing it shows the customer's guess; once every kind is weighed, the real kg and the final price
export default function WeightCard({ request }: { request: RequestDetails }) {
    const isWeighed = request.items.every((item) => item.actualWeight !== undefined);
    // the server works out finalFee on confirm; until then the weighed kg give the same sum
    const weighedSum = Math.round(request.items.reduce((sum, item) => sum + (item.actualWeight ?? 0) * item.pricePerKg, 0) * 100) / 100;
    const total = isWeighed ? request.finalFee ?? toFinalPrice(weighedSum) : request.estimatedFee;
    // the weighed kg came to less than the smallest price, so it was raised to it
    const isRaised = isWeighed && total > weighedSum;

    return (
        <section className="flex flex-col gap-3.5 bg-background border-line p-6 rounded-card-sm">
            <h2 className="step-title">Weight and price</h2>

            <div className="flex flex-col">
                {request.items.map((item) =>
                    <div key={item.categoryId} className="flex items-center gap-3 border-t py-3">
                        <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                            <span className="text-lg leading-6 font-bold wrap-anywhere">{item.name}</span>
                            <span className="leading-5.5 font-medium text-muted-foreground">
                                {item.actualWeight === undefined ?
                                    `You guessed ${item.estimatedWeight} kg, at ${formatPrice(item.pricePerKg)} per kg.`
                                    :
                                    `You guessed ${item.estimatedWeight} kg. We weighed ${item.actualWeight} kg, at ${formatPrice(item.pricePerKg)} per kg.`
                                }
                            </span>
                        </div>
                        <span className="text-lg leading-6 font-bold">
                            {formatPrice((item.actualWeight ?? item.estimatedWeight) * item.pricePerKg)}
                        </span>
                    </div>
                )}

                {isRaised &&
                    <div className="flex items-center gap-3 border-t py-3">
                        <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                            <span className="text-lg leading-6 font-bold">Smallest price</span>
                            <span className="leading-5.5 font-medium text-muted-foreground">Every pickup costs at least {formatPrice(minimumFee)}</span>
                        </div>
                        <span className="text-lg leading-6 font-bold">+{formatPrice(total - weighedSum)}</span>
                    </div>
                }

                {/* once weighed, the guess stays visible as its own line */}
                {isWeighed &&
                    <div className="flex items-center gap-3 border-t py-3">
                        <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                            <span className="text-lg leading-6 font-bold">Estimated price</span>
                            <span className="leading-5.5 font-medium text-muted-foreground">From your guess</span>
                        </div>
                        <span className="text-lg leading-6 font-bold">{formatPrice(request.estimatedFee)}</span>
                    </div>
                }

                <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-foreground pt-3.5">
                    <span className="text-lg leading-6 font-bold">{isWeighed ? "Final price" : "Estimated price"}</span>
                    <span className="summary-total">{formatPrice(total)}</span>
                </div>
            </div>
        </section>
    )
}
