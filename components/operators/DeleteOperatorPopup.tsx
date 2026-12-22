"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";
import { deleteOperator } from "@/lib/api/operators";
import { Operator } from "@/types/operator";

// "Delete Leo Grant?": opened from the details popup, only for an operator who never had a job
// the same popup as deleting an area
export default function DeleteOperatorPopup({ open, onOpenChange, operator, onDeleted }: { open: boolean, onOpenChange: (open: boolean) => void, operator: Operator | null, onDeleted: () => void }) {
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!operator) return;
        setDeleting(true);
        const isDeleted = await deleteOperator(operator._id, operator.name);
        setDeleting(false);
        if (isDeleted) onDeleted();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Delete ${operator?.name}?`}>
            <p className="list-message-text text-muted-foreground">
                They haven’t had any jobs yet, so it’s safe to delete their account. You can’t undo this.
            </p>

            <div className="flex flex-wrap gap-3">
                <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
                    {deleting && <LoaderCircle className="animate-spin" />}
                    {deleting ? "Deleting…" : "Delete Operator"}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Keep It</Button>
            </div>
        </Popup>
    )
}
