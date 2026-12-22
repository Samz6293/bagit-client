import { CheckIcon } from "lucide-react";
import { formatDay, formatPickupDay } from "@/lib/pickup";
import { requestStatuses } from "@/lib/status";
import { RequestDetails } from "@/types/request";

// one row in Progress: done (tick), now (dot) or next (empty circle)
interface Step {
    label: string
    state: "done" | "now" | "next"
    line?: string
}

// the steps every request goes through, in order: every status except the two that end it early
const flow = requestStatuses.filter((status) => status.value !== "REJECTED" && status.value !== "CANCELLED");

// "15 Dec 2026", the day a status was reached, from history
const dayOf = (request: RequestDetails, status: string) => {
    const entry = request.history.find((entry) => entry.status === status);
    return entry ? formatDay(new Date(entry.at)) : undefined;
};

// nowLine: the Operator's job page says what to do next ("Set a date next") instead of the customer's line
function getSteps(request: RequestDetails, nowLine?: string): Step[] {
    const labelOf = (status: string) => requestStatuses.find((item) => item.value === status)?.label ?? status;

    // rejected or cancelled: only what happened, the last one as now, nothing next
    if (request.status === "REJECTED" || request.status === "CANCELLED") {
        return request.history.map((entry, index) => ({
            label: labelOf(entry.status),
            state: index === request.history.length - 1 ? "now" : "done",
            line: formatDay(new Date(entry.at)),
        }));
    }

    // everything before the current status is done, everything after is next; Completed is all done
    const current = flow.findIndex((status) => status.value === request.status);
    return flow.map((status, index) => {
        if (index < current || request.status === "COMPLETED") return { label: status.label, state: "done", line: dayOf(request, status.value) };
        if (index > current) return { label: status.label, state: "next" };
        return {
            label: status.label,
            state: "now",
            line: nowLine ?? (request.status === "SCHEDULED" ? `We’ll come on ${formatPickupDay(request.pickupDate)}` : "Now"),
        };
    });
}

// "Progress": beside the cards at xl, under them below xl
export default function ProgressCard({ request, nowLine, className }: { request: RequestDetails, nowLine?: string, className?: string }) {
    return (
        <aside className={`flex flex-col gap-4 bg-card p-6 rounded-card-sm ${className}`}>
            <h2 className="step-title">Progress</h2>

            {getSteps(request, nowLine).map((step) =>
                <div key={step.label} className="flex items-start gap-3.5">
                    {step.state === "done" &&
                        <span className="flex items-center justify-center shrink-0 size-7 bg-success text-success-foreground rounded-full">
                            <CheckIcon className="size-4.5" strokeWidth={2.6} absoluteStrokeWidth />
                        </span>
                    }
                    {step.state === "now" &&
                        <span className="flex items-center justify-center shrink-0 size-7 bg-sun rounded-full">
                            <span className="size-2.5 bg-sun-foreground rounded-full" />
                        </span>
                    }
                    {step.state === "next" && <span className="shrink-0 size-7 border-step rounded-full" />}

                    {/* the title sits level with the circle: 28 high circle, 24 high title, so 2 down */}
                    <div className="flex flex-col gap-0.5 mt-0.5">
                        <span className={`text-lg leading-6
                            ${step.state === "next" ? "font-semibold text-muted-foreground" : "font-bold"}`}>
                            {step.label}
                        </span>
                        {step.line && <span className="leading-5.5 font-medium text-muted-foreground">{step.line}</span>}
                    </div>
                </div>
            )}
        </aside>
    )
}
