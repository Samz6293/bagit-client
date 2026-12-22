import { formatPrice, minimumFee } from "@/lib/price";

// the lines of "3. Final price": each kind's kg × its saved price, then the total
// lines: kg is null while that kind's weight isn't a number yet ("How many kg?"), and the total leaves it out
export default function PriceLines({ lines, total }: { lines: { key: string, name: string, kg: number | null, pricePerKg: number }[], total: number }) {
    // a total above the lines added up was raised to the minimum price, so one more line says why
    const sum = Math.round(lines.reduce((sum, line) => sum + (line.kg ?? 0) * line.pricePerKg, 0) * 100) / 100;
    const isRaised = total > sum;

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

            {isRaised &&
                <div className="flex items-center gap-3 border-t py-3">
                    <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                        <span className="text-lg leading-6 font-bold">Smallest price</span>
                        <span className="leading-5.5 font-medium text-muted-foreground">Every pickup costs at least {formatPrice(minimumFee)}</span>
                    </div>
                    <span className="text-lg leading-6 font-bold">+{formatPrice(total - sum)}</span>
                </div>
            }

            <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-foreground pt-3.5">
                <span className="text-lg leading-6 font-bold">Final price</span>
                <span className="summary-total">{formatPrice(total)}</span>
            </div>
        </div>
    )
}
