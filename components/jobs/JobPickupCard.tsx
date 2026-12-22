import { formatPickupDate } from "@/lib/pickup";
import { RequestDetails } from "@/types/request";

// "Pickup" on the Operator's job page: where, when, how to call them and their note, two columns from md
// the customer's own Pickup card says "you"; this one says "they"
export default function JobPickupCard({ job }: { job: RequestDetails }) {
    const isDateSet = job.history.some((entry) => entry.status === "SCHEDULED");

    // once collected, the day it was collected; before that, the day set or asked for
    let when = { label: "They asked for", value: `${formatPickupDate(job.pickupDate)}, ${job.timeSlot}` };
    if (isDateSet) when = { label: "Pickup date, set by you", value: `${formatPickupDate(job.pickupDate)}, ${job.timeSlot}` };
    if (job.collectedDate) when = { label: "Collected on", value: formatPickupDate(job.collectedDate) };

    const facts = [
        { label: "Pickup address", value: `${job.address}, ${job.areaName}` },
        when,
        { label: "Phone number", value: job.customer.phone || "Not given" },
        { label: "Their note", value: job.instructions || "None" },
    ];
    // the Operator's own note, once they've written one when weighing
    if (job.operatorNote) facts.push({ label: "Your note", value: job.operatorNote });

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

            {/* the photo taken at the pickup, if there is one: imgbb keeps it, so it opens in a new tab */}
            {job.proofImage &&
                <a href={job.proofImage} target="_blank" rel="noreferrer" className="self-start text-base leading-6 font-bold underline">
                    See the pickup photo
                </a>
            }
        </section>
    )
}
