import { formatPrice } from "@/lib/price";

// the lines of "3. Final price": each kind's kg × its saved price, then the total
// lines: kg is null while that kind's weight isn't a number yet ("How many kg?"), and the total leaves it out
export default function PriceLines({ lines, total }: { lines: { key: string, name: string, kg: number | null, pricePerKg: number }[], total: number }) {
    return (
        <div className="flex flex-col">
            {lines.map((line) =>
                <div key={line.key} className="flex items-center gap-3 border-t py-3">
                    <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                        <span className="text-lg leading-6 font-bold wrap-anywhere">{line.name}</span>
                        <span className="leading-5.5 font-medium text-muted-foreground">
                            {line.kg === null ? `How many kg? At ${formatPrice(line.pricePerKg)} per kg` : `${line.kg} kg at ${formatPrice(line.pricePerKg)} per kg`}
                        </span>
                    </div>
                    <span className="text-lg leading-6 font-bold">{line.kg === null ? "–" : formatPrice(line.kg * line.pricePerKg)}</span>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-foreground pt-3.5">
                <span className="text-lg leading-6 font-bold">Final price</span>
                <span className="summary-total">{formatPrice(total)}</span>
            </div>
        </div>
    )
}
