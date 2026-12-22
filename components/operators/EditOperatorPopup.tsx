"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import Popup from "@/components/dashboard/Popup";
import PhotoBox from "@/components/shared/PhotoBox";
import { saveOperator } from "@/lib/api/operators";
import { uploadWastePhoto } from "@/lib/api/requests";
import { nameError, phoneError } from "@/lib/validate";
import { Operator } from "@/types/operator";

const noErrors = { name: "", phone: "" };

// "Edit Omar Aziz", from Edit Details: name, phone and photo; the email can't change and there's no password here
export default function EditOperatorPopup({ open, onOpenChange, operator, onSaved }: { open: boolean, onOpenChange: (open: boolean) => void, operator: Operator | null, onSaved: () => void }) {
    const [errors, setErrors] = useState(noErrors);
    // starts with their current photo; fileName is empty until a new one is picked
    const [photo, setPhoto] = useState({ url: operator?.image ?? "", fileName: "" });
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    const handlePhoto = async (file: File) => {
        setUploading(true);
        const url = await uploadWastePhoto(file);
        setUploading(false);
        if (url) setPhoto({ url, fileName: file.name });
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!operator) return;
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        const phone = String(formData.get("phone")).trim();

        const found = { name: nameError(name), phone: phoneError(phone) };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        const isSaved = await saveOperator(operator._id, { name, phone, image: photo.url }, () => form.requestSubmit());
        setSaving(false);
        if (isSaved) onSaved();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={`Edit ${operator?.name}`}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-x-3.5
                    md:grid-cols-2">
                    <DashboardField label="Full name" name="name" autoComplete="off" defaultValue={operator?.name} error={errors.name} />
                    <DashboardField label="Email (can’t be changed)" name="email" defaultValue={operator?.email} isLocked />
                    <DashboardField label="Phone number" name="phone" type="tel" autoComplete="off" defaultValue={operator?.phone} error={errors.phone} />
                    {/* with a photo already there, the box offers to change it */}
                    <PhotoBox id="photo" fileName={photo.fileName || (photo.url ? "Change Photo" : "")} uploading={uploading} onPick={handlePhoto} />
                </div>

                <Button type="submit" disabled={saving || uploading} className="self-start">
                    {saving && <LoaderCircle className="animate-spin" />}
                    {saving ? "Saving…" : "Save Changes"}
                </Button>
            </form>
        </Popup>
    )
}
