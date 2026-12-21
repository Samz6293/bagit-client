"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import { changePhoto, saveProfile } from "@/lib/api/users";
import { nameError, optionalPhoneError, phoneError } from "@/lib/validate";
import { Profile, Role } from "@/types/user";

const noErrors = { name: "", phone: "" };

// the card on every Profile page: photo row, fields, Save Changes
// only the customer has an address; only the operator must have a phone number
export default function ProfileForm({ role, profile }: { role: Role, profile: Profile }) {
    const router = useRouter();
    const [errors, setErrors] = useState(noErrors);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const photoInputRef = useRef<HTMLInputElement>(null);
    const isCustomer = role === "customer";

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        const phone = String(formData.get("phone")).trim();
        const address = String(formData.get("address") ?? "").trim();

        // show every message at once, and move to the first wrong field
        const found = { name: nameError(name), phone: role === "operator" ? phoneError(phone) : optionalPhoneError(phone) };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLInputElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        // Try Again in the toast sends this same form again
        const isSaved = await saveProfile(isCustomer ? { name, phone, address } : { name, phone }, () => form.requestSubmit());
        setSaving(false);

        // reload the server parts of the page, so the new name shows in "Hi Sara" and the menus too
        if (isSaved) router.refresh();
    };

    // runs when a photo is picked; it saves at once, without Save Changes
    const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const photo = e.target.files?.[0];
        // empty the input, so picking the same photo again still counts as a change
        e.target.value = "";
        if (!photo) return;

        setUploading(true);
        const isChanged = await changePhoto(photo);
        setUploading(false);
        if (isChanged) router.refresh();
    };

    return (
        // noValidate: our own messages instead of the browser's
        <form onSubmit={handleSubmit} noValidate className="flex flex-col items-start gap-6 bg-background border-line p-6 rounded-card-sm">
            {/* photo circle + Change Photo + note */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                {/* the photo, or the first letter until there is one */}
                {profile.image ?
                    <Image src={profile.image} alt="" width={96} height={96} className="size-24 rounded-full object-cover" />
                    :
                    <div aria-hidden="true" className="profile-initial flex items-center justify-center size-24 bg-primary text-primary-foreground rounded-full font-bold">
                        {profile.name.charAt(0).toUpperCase()}
                    </div>
                }

                {/* the file picker is hidden; Change Photo opens it, because a file input can't be styled like our button */}
                <input ref={photoInputRef} type="file" accept="image/jpeg,image/png" onChange={handlePhotoChange} hidden />
                <Button type="button" variant="outline" disabled={uploading} onClick={() => photoInputRef.current?.click()}>
                    {uploading && <LoaderCircle className="animate-spin" />}
                    {uploading ? "Uploading…" : "Change Photo"}
                </Button>
                <p className="card-text basis-full text-muted-foreground
                    md:basis-auto">
                    JPG or PNG, up to 2 MB
                </p>
            </div>

            {/* fields: 1 column, 2 from md, 3 at xl; no gap down, because each field already ends in its message line */}
            <div className="grid grid-cols-1 gap-x-4 w-full
                md:grid-cols-2 xl:grid-cols-3">
                <DashboardField label="Full name" name="name" autoComplete="name" defaultValue={profile.name} error={errors.name} />
                <DashboardField label="Email (can’t be changed)" name="email" type="email" defaultValue={profile.email} isLocked />
                <DashboardField label={role === "admin" ? "Phone number (optional)" : "Phone number"} name="phone" type="tel" autoComplete="tel"
                    defaultValue={profile.phone ?? ""} error={errors.phone}
                    note={isCustomer && !profile.phone ? "Add your number so we can call you about your pickups." : ""}
                    className={isCustomer ? "" : "md:col-span-2 xl:col-span-1"} />
                {isCustomer &&
                    <DashboardField label="Address" name="address" autoComplete="street-address" defaultValue={profile.address ?? ""} className="xl:col-span-3" />
                }
            </div>

            <Button type="submit" disabled={saving}>
                {saving && <LoaderCircle className="animate-spin" />}
                {saving ? "Saving…" : "Save Changes"}
            </Button>
        </form>
    )
}
