"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import Popup from "@/components/dashboard/Popup";
import AdminRequestLines from "@/components/requests/AdminRequestLines";
import PaymentTag from "@/components/requests/PaymentTag";
import StatusTag from "@/components/requests/StatusTag";
import { assignOperator } from "@/lib/api/requests";
import { formatPickupDate } from "@/lib/pickup";
import { Operator } from "@/types/operator";
import { RequestDetails } from "@/types/request";

// one request, opened from the Admin's list; what it offers depends on the status
// REQUESTED: "Review BG-1042", pick who collects it, Approve and Assign or Reject
// APPROVED, SCHEDULED: change the operator (Save Operator) or Cancel Request
// every other status: only shows it, with the operator once it is collected
export default function AdminRequestPopup({ open, onOpenChange, request, operators, onReject, onCancel, onChanged }: { open: boolean, onOpenChange: (open: boolean) => void, request: RequestDetails | null, operators: Operator[] | null, onReject: () => void, onCancel: () => void, onChanged: () => void }) {
    // only active operators can get jobs; the request's own operator starts picked, if they still can
    const activeOperators = (operators ?? []).filter((operator) => operator.isActive);
    const currentId = request?.operator?.id ?? "";
    const isCurrentActive = activeOperators.some((operator) => operator._id === currentId);
    const [operatorId, setOperatorId] = useState(isCurrentActive ? currentId : "");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    if (!request) return null;
    const isReview = request.status === "REQUESTED";
    const canReassign = request.status === "APPROVED" || request.status === "SCHEDULED";
    const isCollected = !isReview && !canReassign && request.status !== "REJECTED" && request.status !== "CANCELLED";

    const facts = [
        { label: "Customer", value: request.customer.name },
        // after collection the operator matters more than the customer's number
        isCollected && request.operator ?
            { label: "Operator", value: request.operator.name }
            :
            { label: "Phone number", value: request.customer.phone || "Not given" },
        { label: "Pickup address", value: `${request.address}, ${request.areaName}` },
        { label: isCollected ? "Collected" : canReassign ? "Pickup date" : "Asked for", value: `${formatPickupDate(request.pickupDate)}, ${request.timeSlot}` },
    ];

    const options = activeOperators.map((operator) => ({ value: operator._id, label: operator.name }));

    // a note under the select when there's nobody to pick, or the current operator was turned off
    let note = "";
    if (operators === null) note = "The operators didn’t load. Close this and open it again.";
    else if (activeOperators.length === 0) note = "There’s no active operator. Add one in Operators first.";
    else if (canReassign && !isCurrentActive) note = `${request.operator?.name ?? "Their operator"} is turned off. Choose someone else.`;

    const handleAssign = async () => {
        const operator = activeOperators.find((item) => item._id === operatorId);
        if (!operator) {
            setError("Choose who collects it.");
            return;
        }
        setError("");
        setSaving(true);
        const result = await assignOperator(request, operator, handleAssign);
        setSaving(false);
        if (result !== "failed") onChanged();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={isReview ? `Review ${request.requestNumber}` : request.requestNumber}>
            {/* the tags; a request waiting for review has nothing to show here yet */}
            {!isReview &&
                <div className="flex flex-wrap gap-2">
                    <StatusTag status={request.status} />
                    <PaymentTag status={request.paymentStatus} />
                </div>
            }

            <div className="grid grid-cols-1 gap-x-3.5 gap-y-4
                sm:grid-cols-2">
                {facts.map((fact) =>
                    <div key={fact.label} className="flex flex-col gap-0.5 min-w-0">
                        <p className="text-base leading-5.5 font-medium text-muted-foreground">{fact.label}</p>
                        <p className="text-lg leading-6.25 font-semibold wrap-anywhere">{fact.value}</p>
                    </div>
                )}
            </div>

            <AdminRequestLines request={request} />

            {(isReview || canReassign) &&
                <>
                    {/* error: the select's message line, which also holds the note */}
                    <DashboardSelect label={isReview ? "Who should collect it?" : "Operator"} id="operator" value={operatorId || null}
                        onValueChange={setOperatorId} options={options} placeholder="Choose an operator" error={error || note} />

                    <div className="flex flex-wrap gap-3">
                        <Button disabled={saving || options.length === 0 || (canReassign && operatorId === currentId)} onClick={handleAssign}>
                            {saving && <LoaderCircle className="animate-spin" />}
                            {saving ? "Saving…" : isReview ? "Approve and Assign" : "Save Operator"}
                        </Button>
                        <Button variant="destructive" onClick={isReview ? onReject : onCancel}>
                            {isReview ? "Reject" : "Cancel Request"}
                        </Button>
                    </div>
                </>
            }
        </Popup>
    )
}
