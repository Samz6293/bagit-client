"use client";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";

// "Cancel BG-1038?": asks once more before cancelling; day is "19 Dec" once the Operator has set it, null before
// text replaces the customer's words, for the Admin's Requests page
export default function CancelPopup({ open, onOpenChange, requestNumber, day, cancelling, onCancel, text }: { open: boolean, onOpenChange: (open: boolean) => void, requestNumber: string, day: string | null, cancelling: boolean, onCancel: () => void, text?: string }) {
    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Cancel ${requestNumber}?`}>
            <p className="list-message-text font-medium text-muted-foreground">
                {text ?? `${day ? `We won’t come on ${day}.` : "We won’t come for this one."} You can always ask for a new pickup.`}
            </p>

            <div className="flex flex-wrap gap-3">
                <Button variant="destructive" disabled={cancelling} onClick={onCancel}>
                    {cancelling && <LoaderCircle className="animate-spin" />}
                    {cancelling ? "Cancelling…" : "Cancel Request"}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Keep It</Button>
            </div>
        </Popup>
    )
}
