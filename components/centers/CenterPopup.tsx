"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import Popup from "@/components/dashboard/Popup";
import { saveCenter } from "@/lib/api/centers";
import { CenterWithTotals } from "@/types/center";

const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const noErrors = { name: "", address: "" };

// add a center (center is null) or edit one; like AreaPopup: one that was used shows a note instead of Delete Center
export default function CenterPopup({ open, onOpenChange, center, onSaved, onDelete }: { open: boolean, onOpenChange: (open: boolean) => void, center: CenterWithTotals | null, onSaved: () => void, onDelete: () => void }) {
    const [errors, setErrors] = useState(noErrors);
    const [status, setStatus] = useState(center?.isActive === false ? "inactive" : "active");
    const [saving, setSaving] = useState(false);
    const isInUse = !!center && center.requestCount > 0;

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        const address = String(formData.get("address")).trim();

        const found = {
            name: name ? "" : "Enter the center’s name.",
            address: address ? "" : "Enter the address.",
        };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        const isSaved = await saveCenter({ name, address, isActive: status === "active" }, center?._id ?? null, () => form.requestSubmit());
        setSaving(false);
        if (isSaved) onSaved();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={center ? `Edit ${center.name}` : "Add a center"}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-x-3.5
                    md:grid-cols-2">
                    <DashboardField label="Name" name="name" autoComplete="off" defaultValue={center?.name} error={errors.name} />
                    <DashboardSelect label="Status" id="status" value={status} onValueChange={setStatus} options={statusOptions} error="" />
                    <DashboardField label="Address" name="address" autoComplete="off" defaultValue={center?.address} error={errors.address}
                        className="md:col-span-2" />
                </div>

                {isInUse &&
                    <p className="card-text text-muted-foreground">
                        {center.recycledKg.toLocaleString("en-US")} kg was recycled here, so it can’t be deleted. Set it to Inactive to stop new ones.
                    </p>
                }

                <div className="flex flex-wrap gap-3">
                    <Button type="submit" disabled={saving}>
                        {saving && <LoaderCircle className="animate-spin" />}
                        {saving ? "Saving…" : center ? "Save Changes" : "Add Center"}
                    </Button>
                    {center && !isInUse && <Button type="button" variant="destructive" onClick={onDelete}>Delete Center</Button>}
                </div>
            </form>
        </Popup>
    )
}
