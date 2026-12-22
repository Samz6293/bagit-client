"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Popup from "@/components/dashboard/Popup";
import { deleteCategory, saveCategory } from "@/lib/api/categories";
import { CategoryWithCount } from "@/types/category";

// asks once more before Turn Off ("Turn off Plastic?") or Delete Category ("Delete Electronics?")
// both come from the edit popup; Turn Off only for a category requests used, Delete only for one nobody used
export default function CategoryConfirmPopup({ open, onOpenChange, category, action, onDone }: { open: boolean, onOpenChange: (open: boolean) => void, category: CategoryWithCount | null, action: "turn off" | "delete", onDone: () => void }) {
    const [working, setWorking] = useState(false);
    const isTurnOff = action === "turn off";

    const handleConfirm = async () => {
        if (!category) return;
        setWorking(true);
        // Turn Off saves the same category with isActive false: only the fields a category has, not its _id or count
        const { name, description, examples, image, pricePerKg, becomes, impact } = category;
        const isDone = isTurnOff
            ? await saveCategory({ name, description, examples, image, pricePerKg, becomes, impact, isActive: false }, category, handleConfirm)
            : await deleteCategory(category._id, category.name);
        setWorking(false);
        if (isDone) onDone();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={isTurnOff ? `Turn off ${category?.name}?` : `Delete ${category?.name}?`}>
            <p className="list-message-text text-muted-foreground">
                {isTurnOff ?
                    "Customers won’t be able to pick it any more. Old requests stay as they are, and you can turn it back on."
                    :
                    "Nobody has picked it yet, so it’s safe to delete. You can’t undo this."
                }
            </p>

            <div className="flex flex-wrap gap-3">
                <Button variant="destructive" disabled={working} onClick={handleConfirm}>
                    {working && <LoaderCircle className="animate-spin" />}
                    {working ? (isTurnOff ? "Turning off…" : "Deleting…") : (isTurnOff ? "Turn Off" : "Delete Category")}
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>{isTurnOff ? "Keep It On" : "Keep It"}</Button>
            </div>
        </Popup>
    )
}
