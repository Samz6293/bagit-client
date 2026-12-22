"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import Popup from "@/components/dashboard/Popup";
import PhotoBox from "@/components/shared/PhotoBox";
import { addOperator } from "@/lib/api/operators";
import { uploadWastePhoto } from "@/lib/api/requests";
import { emailError, nameError, passwordError, phoneError } from "@/lib/validate";

const noErrors = { name: "", email: "", phone: "", password: "" };

// "Add an operator": the only way an operator account is made
export default function AddOperatorPopup({ open, onOpenChange, onSaved }: { open: boolean, onOpenChange: (open: boolean) => void, onSaved: () => void }) {
    const [errors, setErrors] = useState(noErrors);
    // the name as it is typed, for "Give Leo the password yourself."
    const [name, setName] = useState("");
    const [photo, setPhoto] = useState({ url: "", fileName: "" });
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    // the photo uploads as soon as it's picked (the same upload as Request Pickup's photos), so Add Operator only sends its link
    const handlePhoto = async (file: File) => {
        setUploading(true);
        const url = await uploadWastePhoto(file);
        setUploading(false);
        if (url) setPhoto({ url, fileName: file.name });
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const email = String(formData.get("email")).trim();
        const phone = String(formData.get("phone")).trim();
        const password = String(formData.get("password"));

        // show every message at once, and move to the first wrong field
        const found = {
            name: nameError(name),
            email: emailError(email),
            phone: phoneError(phone),
            password: passwordError(password),
        };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        // Try Again in the toast sends this same form again
        const result = await addOperator({ name: name.trim(), email, phone, password, image: photo.url }, () => form.requestSubmit());
        setSaving(false);

        if (result === "email taken") {
            setErrors({ ...noErrors, email: "Someone already uses this email." });
            form.querySelector<HTMLElement>("#email")?.focus();
        }
        if (result === "saved") onSaved();
    };

    // the first name, or "them" until a name is typed
    const firstName = name.trim().split(" ")[0] || "them";

    return (
        <Popup open={open} onOpenChange={onOpenChange} title="Add an operator">
            {/* noValidate: our own messages instead of the browser's */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* two columns from md; no gap down, because each field already ends in its message line */}
                <div className="grid grid-cols-1 gap-x-3.5
                    md:grid-cols-2">
                    <DashboardField label="Full name" name="name" autoComplete="off" value={name} onChange={setName} error={errors.name} />
                    <DashboardField label="Email" name="email" type="email" autoComplete="off" error={errors.email} />
                    <DashboardField label="Phone number" name="phone" type="tel" autoComplete="off" error={errors.phone} />
                    {/* new-password: the browser offers to make one up instead of filling in the Admin's own */}
                    <DashboardField label="Temporary password" name="password" type="password" autoComplete="new-password" error={errors.password} />
                    <PhotoBox id="photo" fileName={photo.fileName} uploading={uploading} onPick={handlePhoto}
                        className="md:col-span-2" />
                </div>

                <p className="card-text text-muted-foreground">
                    Give {firstName} the password yourself. We don’t email it.
                </p>

                <Button type="submit" disabled={saving || uploading} className="self-start">
                    {saving && <LoaderCircle className="animate-spin" />}
                    {saving ? "Adding…" : "Add Operator"}
                </Button>
            </form>
        </Popup>
    )
}
