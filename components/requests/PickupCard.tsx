import { formatPickupDate } from "@/lib/pickup";
import { RequestDetails } from "@/types/request";

// "Pickup": where, when, who and the note, two columns from md
// isDateSet: the Operator has set the date (the request reached SCHEDULED)
export default function PickupCard({ request, isDateSet }: { request: RequestDetails, isDateSet: boolean }) {
    const isCancelled = request.status === "CANCELLED";
    const isEnded = isCancelled || request.status === "REJECTED";

    // "Pickup date" once it is set; "Was planned for" if it was set and then cancelled; "You asked for" otherwise
    let dateLabel = "You asked for";
    if (isDateSet && !isEnded) dateLabel = "Pickup date";
    if (isDateSet && isCancelled) dateLabel = "Was planned for";

    // a cancelled request only names the operator: there's no reason to call them any more
    let operator = "Nobody yet";
    if (request.operator) operator = isCancelled ? request.operator.name : `${request.operator.name}, ${request.operator.phone}`;

    const facts = [
        { label: "Pickup address", value: `${request.address}, ${request.areaName}` },
        { label: dateLabel, value: `${formatPickupDate(request.pickupDate)}, ${request.timeSlot}` },
        { label: "Your operator", value: operator },
        request.operatorNote ?
            { label: "Operator’s note", value: request.operatorNote }
            :
            { label: "Your note", value: request.instructions || "None" },
    ];

    return (
        <section className="flex flex-col gap-4.5 bg-background border-line p-6 rounded-card-sm">
            <h2 className="step-title">Pickup</h2>

            <div className="grid grid-cols-1 gap-x-5 gap-y-4
                md:grid-cols-2">
                {facts.map((fact) =>
                    <div key={fact.label} className="flex flex-col gap-0.5">
                        <span className="leading-5.5 font-medium text-muted-foreground">{fact.label}</span>
                        <span className="text-lg leading-6.25 font-semibold wrap-anywhere">{fact.value}</span>
                    </div>
                )}
            </div>
        </section>
    )
}
