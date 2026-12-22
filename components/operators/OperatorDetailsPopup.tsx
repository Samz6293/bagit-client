"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActiveTag from "@/components/dashboard/ActiveTag";
import Popup from "@/components/dashboard/Popup";
import { setOperatorActive } from "@/lib/api/operators";
import { formatPickupDate } from "@/lib/pickup";
import { requestStatuses } from "@/lib/status";
import { Operator } from "@/types/operator";

// the operator's name as the title, their numbers, contact, the jobs they still have, and what the Admin can do
// buttons: Edit Details always; Turn Off or Turn On for an operator with jobs; Delete only for one who never had a job
export default function OperatorDetailsPopup({ open, onOpenChange, operator, onEdit, onDelete, onChanged }: { open: boolean, onOpenChange: (open: boolean) => void, operator: Operator | null, onEdit: () => void, onDelete: () => void, onChanged: () => void }) {
    const [switching, setSwitching] = useState(false);

    if (!operator) return null;
    const hasJobs = operator.jobCount > 0;

    const numbers = [
        { label: "Jobs", value: operator.jobCount.toLocaleString("en-US") },
        { label: "Completed", value: operator.completedCount.toLocaleString("en-US") },
        { label: "Collected", value: `${operator.collectedKg.toLocaleString("en-US")} kg` },
    ];

    const facts = [
        { label: "Email", value: operator.email },
        { label: "Phone number", value: operator.phone },
    ];

    const handleSwitch = async () => {
        setSwitching(true);
        const isSwitched = await setOperatorActive(operator, !operator.isActive);
        setSwitching(false);
        if (isSwitched) onChanged();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={operator.name}>
            <div>
                <ActiveTag isActive={operator.isActive} />
            </div>

            {/* numbers: three in a row, and on narrow phones they wrap onto more lines */}
            <div className="flex flex-wrap gap-2.5">
                {numbers.map((number) =>
                    <div key={number.label} className="flex flex-col justify-between flex-1 basis-33 gap-2 bg-card pt-4.5 px-4 pb-4 rounded-stat">
                        <p className="text-base leading-5 font-semibold text-muted-foreground">{number.label}</p>
                        <p className="popup-title whitespace-nowrap">{number.value}</p>
                    </div>
                )}
            </div>

            {/* email + phone, side by side from sm */}
            <div className="grid grid-cols-1 gap-x-3.5 gap-y-4
                sm:grid-cols-2">
                {facts.map((fact) =>
                    <div key={fact.label} className="flex flex-col gap-0.5 min-w-0">
                        <p className="text-base leading-5.5 font-medium text-muted-foreground">{fact.label}</p>
                        <p className="text-lg leading-6.25 font-semibold wrap-anywhere">{fact.value}</p>
                    </div>
                )}
            </div>

            {/* the jobs they still have to finish, soonest first */}
            {operator.openJobs.length === 0 ?
                <p className="border-t pt-3 card-text text-muted-foreground">No open jobs right now.</p>
                :
                <ul>
                    {operator.openJobs.map((job) =>
                        // flex-wrap + basis-32: on the narrowest phones the status drops below instead of squeezing the number
                        <li key={job._id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t py-3">
                            <div className="flex flex-col gap-0.5 flex-1 basis-32 min-w-0">
                                <p className="text-lg leading-6 font-bold">{job.requestNumber}</p>
                                <p className="text-base leading-5.5 font-medium text-muted-foreground wrap-anywhere">
                                    {job.customerName}, {formatPickupDate(job.pickupDate)}
                                </p>
                            </div>
                            <p className="shrink-0 text-lg leading-6 font-bold">
                                {requestStatuses.find((item) => item.value === job.status)?.label ?? job.status}
                            </p>
                        </li>
                    )}
                </ul>
            }

            <div className="flex flex-wrap gap-3">
                <Button onClick={onEdit}>Edit Details</Button>

                {(hasJobs || !operator.isActive) &&
                    <Button variant={operator.isActive ? "destructive" : "outline"} disabled={switching} onClick={handleSwitch}>
                        {switching && <LoaderCircle className="animate-spin" />}
                        {operator.isActive ? "Turn Off" : "Turn On"}
                    </Button>
                }

                {!hasJobs && <Button variant="destructive" onClick={onDelete}>Delete</Button>}
            </div>
        </Popup>
    )
}
