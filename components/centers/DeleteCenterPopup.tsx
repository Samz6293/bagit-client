"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";
import { deleteCenter } from "@/lib/api/centers";
import { CenterWithTotals } from "@/types/center";

// "Delete Old Glass House?": opened from the edit popup, only for a center nobody has used; like deleting an area
export default function DeleteCenterPopup({ open, onOpenChange, center, onDeleted }: { open: boolean, onOpenChange: (open: boolean) => void, center: CenterWithTotals | null, onDeleted: () => void }) {
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!center) return;
        setDeleting(true);
        const isDeleted = await deleteCenter(center._id, center.name);
        setDeleting(false);
        if (isDeleted) onDeleted();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Delete ${center?.name}?`}>
            <p className="list-message-text text-muted-foreground">
                No recycled waste went here yet, so it’s safe to delete. You can’t undo this.
            </p>

            <div className="flex flex-wrap gap-3">
                <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
                    {deleting && <LoaderCircle className="animate-spin" />}
                    {deleting ? "Deleting…" : "Delete Center"}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Keep It</Button>
            </div>
        </Popup>
    )
}
