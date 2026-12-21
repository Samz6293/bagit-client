"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";
import { deleteArea } from "@/lib/api/areas";
import { AreaWithCounts } from "@/types/area";

// "Delete Harbor?": opened from the edit popup, only for an area nobody has used
export default function DeleteAreaPopup({ open, onOpenChange, area, onDeleted }: { open: boolean, onOpenChange: (open: boolean) => void, area: AreaWithCounts | null, onDeleted: () => void }) {
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!area) return;
        setDeleting(true);
        const isDeleted = await deleteArea(area._id, area.name);
        setDeleting(false);
        if (isDeleted) onDeleted();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Delete ${area?.name}?`}>
            <p className="list-message-text text-muted-foreground">
                Nobody has used this area yet, so it’s safe to delete. You can’t undo this.
            </p>

            <div className="flex flex-wrap gap-3">
                <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
                    {deleting && <LoaderCircle className="animate-spin" />}
                    {deleting ? "Deleting…" : "Delete Area"}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Keep It</Button>
            </div>
        </Popup>
    )
}
