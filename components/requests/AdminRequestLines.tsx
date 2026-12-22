import { formatPrice, minimumFee, toFinalPrice } from "@/lib/price";
import { RequestDetails } from "@/types/request";

// one row of the list below; isTotal is the price row, drawn bigger with a dark line on top
interface LineRow {
    key: string
    label: string
    text: string
    value: string
    isTotal?: boolean
}

// the middle of the Admin's request popup: one line per kind, the price, then what got recycled or why it was turned down
// before weighing: the customer's guesses and the estimated price; after: the weighed kg and the final price
export default function AdminRequestLines({ request }: { request: RequestDetails }) {
    const isWeighed = request.items.every((item) => item.actualWeight !== undefined);
    // the server works out finalFee on confirm; until then the weighed kg give the same sum
    const weighedSum = Math.round(request.items.reduce((sum, item) => sum + (item.actualWeight ?? 0) * item.pricePerKg, 0) * 100) / 100;
    const total = isWeighed ? request.finalFee ?? toFinalPrice(weighedSum) : request.estimatedFee;
    // "Paper and Glass", for the Recycled line
    const kinds = request.items.map((item) => item.name).join(" and ");
    const recycling = request.recycling;

    const rows: LineRow[] = request.items.map((item) => {
        const kg = item.actualWeight ?? item.estimatedWeight;
        return { key: item.categoryId, label: item.name, text: `${kg} kg at ${formatPrice(item.pricePerKg)} per kg`, value: formatPrice(kg * item.pricePerKg) };
    });
    // the weighed kg came to less than the smallest price, so it was raised to it
    if (isWeighed && total > weighedSum) {
        rows.push({ key: "minimum", label: "Smallest price", text: `Every pickup costs at least ${formatPrice(minimumFee)}`, value: `+${formatPrice(total - weighedSum)}` });
    }
    rows.push({ key: "total", label: isWeighed ? "Final price" : "Estimated price", text: "", value: formatPrice(total), isTotal: true });

    if (recycling) {
        rows.push({ key: "recycled", label: "Recycled", text: recycling.centerName ? `${kinds}, at ${recycling.centerName}` : kinds, value: `${recycling.recycledWeight} kg` });
        rows.push({ key: "not-recycled", label: "Not recycled", text: recycling.notRecycledReason, value: `${recycling.notRecycledWeight} kg` });
    }
    if (request.status === "REJECTED" && request.rejectReason) {
        rows.push({ key: "reason", label: "Why it was turned down", text: request.rejectReason, value: "" });
    }

    return (
        <div className="flex flex-col">
            {rows.map((row) =>
                <div key={row.key} className={`flex items-center gap-3 py-3
                    ${row.isTotal ? "flex-wrap justify-between border-t border-foreground py-3.5" : "border-t"}`}>
                    <div className="flex flex-col flex-1 gap-0.5 min-w-0">
                        <span className="text-lg leading-6 font-bold">{row.label}</span>
                        {row.text && <span className="leading-5.5 font-medium text-muted-foreground wrap-anywhere">{row.text}</span>}
                    </div>
                    {row.value && <span className={`shrink-0 font-bold ${row.isTotal ? "summary-total" : "text-lg leading-6"}`}>{row.value}</span>}
                </div>
            )}
        </div>
    )
}
