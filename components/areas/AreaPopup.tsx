"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import Popup from "@/components/dashboard/Popup";
import { saveArea } from "@/lib/api/areas";
import { AreaWithCounts } from "@/types/area";

const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const noErrors = { name: "", city: "", description: "" };

// add an area (area is null) or edit one
// an area that requests use can't be deleted, so it shows a note instead of Delete Area
export default function AreaPopup({ open, onOpenChange, area, onSaved, onDelete }: { open: boolean, onOpenChange: (open: boolean) => void, area: AreaWithCounts | null, onSaved: () => void, onDelete: () => void }) {
    const [errors, setErrors] = useState(noErrors);
    const [status, setStatus] = useState(area?.isActive === false ? "inactive" : "active");
    const [saving, setSaving] = useState(false);
    const isInUse = !!area && area.requestCount > 0;

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        const city = String(formData.get("city")).trim();
        const description = String(formData.get("description")).trim();

        // show every message at once, and move to the first wrong field
        const found = {
            name: name ? "" : "Enter the area’s name.",
            city: city ? "" : "Enter the city or district.",
            description: description ? "" : "Enter a short description.",
        };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        // Try Again in the toast sends this same form again
        const isSaved = await saveArea({ name, city, description, isActive: status === "active" }, area?._id ?? null, () => form.requestSubmit());
        setSaving(false);
        if (isSaved) onSaved();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={area ? `Edit ${area.name}` : "Add an area"}>
            {/* noValidate: our own messages instead of the browser's */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* name + city side by side from md; no gap down, because each field already ends in its message line */}
                <div className="grid grid-cols-1 gap-x-3.5
                    md:grid-cols-2">
                    <DashboardField label="Area name" name="name" defaultValue={area?.name} error={errors.name} />
                    <DashboardField label="City or district" name="city" defaultValue={area?.city} error={errors.city} />
                    <DashboardField label="Short description" name="description" defaultValue={area?.description} error={errors.description} isLong
                        className="md:col-span-2" />
                    <DashboardSelect label="Status" id="status" value={status} onValueChange={setStatus} options={statusOptions}
                        className="md:col-span-2" />
                </div>

                {isInUse &&
                    <p className="card-text text-muted-foreground">
                        {area.requestCount.toLocaleString("en-US")} {area.requestCount === 1 ? "request uses" : "requests use"} this area, so it can’t be deleted. Set it to Inactive to stop new ones.
                    </p>
                }

                <div className="flex flex-wrap gap-3">
                    <Button type="submit" disabled={saving}>
                        {saving && <LoaderCircle className="animate-spin" />}
                        {saving ? "Saving…" : area ? "Save Changes" : "Add Area"}
                    </Button>
                    {area && !isInUse && <Button type="button" variant="destructive" onClick={onDelete}>Delete Area</Button>}
                </div>
            </form>
        </Popup>
    )
}
