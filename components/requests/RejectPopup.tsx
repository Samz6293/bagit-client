"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import Popup from "@/components/dashboard/Popup";
import { rejectRequest } from "@/lib/api/requests";
import { RequestDetails } from "@/types/request";

// "Reject BG-1042?": opened from Review; the reason is saved and the customer reads it on their Request Details
export default function RejectPopup({ open, onOpenChange, request, onBack, onChanged }: { open: boolean, onOpenChange: (open: boolean) => void, request: RequestDetails | null, onBack: () => void, onChanged: () => void }) {
    const [error, setError] = useState("");
    const [rejecting, setRejecting] = useState(false);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!request) return;
        const form = e.currentTarget;
        const reason = String(new FormData(form).get("reason")).trim();

        // the server allows up to 500 characters, the same as here
        const message = !reason ? "Tell them why, so they know what to change." : reason.length > 500 ? "Keep it under 500 characters." : "";
        setError(message);
        if (message) {
            form.querySelector<HTMLElement>("#reason")?.focus();
            return;
        }

        setRejecting(true);
        const result = await rejectRequest(request, reason, () => form.requestSubmit());
        setRejecting(false);
        if (result !== "failed") onChanged();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Reject ${request?.requestNumber}?`}>
            <p className="card-text text-muted-foreground">
                {request?.customer.name.split(" ")[0]} will see your reason, so keep it clear and kind.
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <DashboardField label="Reason" name="reason" error={error} isLong />

                <div className="flex flex-wrap gap-3">
                    <Button type="submit" variant="destructive" disabled={rejecting}>
                        {rejecting && <LoaderCircle className="animate-spin" />}
                        {rejecting ? "Rejecting…" : "Reject Request"}
                    </Button>
                    <Button type="button" variant="outline" onClick={onBack}>Go Back</Button>
                </div>
            </form>
        </Popup>
    )
}
