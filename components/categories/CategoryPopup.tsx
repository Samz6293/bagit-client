"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardField from "@/components/dashboard/DashboardField";
import DashboardSelect from "@/components/dashboard/DashboardSelect";
import Popup from "@/components/dashboard/Popup";
import PhotoBox from "@/components/shared/PhotoBox";
import { saveCategory } from "@/lib/api/categories";
import { uploadWastePhoto } from "@/lib/api/requests";
import { formatPrice } from "@/lib/price";
import { CategoryWithCount } from "@/types/category";

const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
];

const noErrors = { name: "", price: "", image: "", description: "", examples: "" };

// the last part of a link, for the picture box: "/categories/plastic.svg" → "plastic.svg"
const fileNameOf = (link: string) => link.split("/").pop() ?? "";

// add a category (category is null) or edit one
// a category that requests used can't be deleted: it shows a note, and Turn Off instead of Delete Category
export default function CategoryPopup({ open, onOpenChange, category, onSaved, onTurnOff, onDelete }: { open: boolean, onOpenChange: (open: boolean) => void, category: CategoryWithCount | null, onSaved: () => void, onTurnOff: () => void, onDelete: () => void }) {
    const [errors, setErrors] = useState(noErrors);
    const [status, setStatus] = useState(category?.isActive === false ? "inactive" : "active");
    const [image, setImage] = useState({ url: category?.image ?? "", fileName: category ? fileNameOf(category.image) : "" });
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const isInUse = !!category && category.requestCount > 0;

    // the picture uploads as soon as it's picked, the same upload as Request Pickup's photos
    const handlePicture = async (file: File) => {
        setUploading(true);
        const url = await uploadWastePhoto(file);
        setUploading(false);
        if (url) setImage({ url, fileName: file.name });
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name")).trim();
        // "$0.50" or "0.5": the $ is only how it's shown
        const priceText = String(formData.get("price")).replace("$", "").trim();
        const pricePerKg = Number(priceText);
        const description = String(formData.get("description")).trim();
        // "Jam jars, Sauce bottles" → ["Jam jars", "Sauce bottles"]
        const examples = String(formData.get("examples")).split(",").map((example) => example.trim()).filter(Boolean);
        const becomes = String(formData.get("becomes")).trim();
        const impact = String(formData.get("impact")).trim();

        // show every message at once, and move to the first wrong field
        const found = {
            name: name ? "" : "Enter the category’s name.",
            price: priceText && pricePerKg > 0 && pricePerKg <= 100 ? "" : "Write the price, like 0.50.",
            image: image.url ? "" : "Add a picture.",
            description: description ? "" : "Say what kind of waste it is.",
            examples: examples.length > 0 ? "" : "List a few things, with a comma between them.",
        };
        setErrors(found);
        const firstWrong = Object.entries(found).find(([, message]) => message);
        if (firstWrong) {
            form.querySelector<HTMLElement>(`#${firstWrong[0]}`)?.focus();
            return;
        }

        setSaving(true);
        const isSaved = await saveCategory(
            { name, pricePerKg, image: image.url, description, examples, becomes, impact, isActive: status === "active" },
            category, () => form.requestSubmit(),
        );
        setSaving(false);
        if (isSaved) onSaved();
    };

    return (
        <Popup open={open} onOpenChange={onOpenChange} title={category ? `Edit ${category.name}` : "Add a category"}>
            {/* noValidate: our own messages instead of the browser's */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* two columns from md; no gap down, because each field already ends in its message line */}
                <div className="grid grid-cols-1 gap-x-3.5
                    md:grid-cols-2">
                    <DashboardField label="Name" name="name" autoComplete="off" defaultValue={category?.name} error={errors.name} />
                    <DashboardField label="Price per kg" name="price" inputMode="decimal" autoComplete="off"
                        defaultValue={category ? formatPrice(category.pricePerKg) : ""} error={errors.price} />
                    <PhotoBox id="image" label="Picture" emptyText="Add a picture" fileName={image.fileName ? `Change ${image.fileName}` : ""}
                        uploading={uploading} onPick={handlePicture} error={errors.image} />
                    <DashboardSelect label="Status" id="status" value={status} onValueChange={setStatus} options={statusOptions} error="" />
                    <DashboardField label="Description" name="description" defaultValue={category?.description} error={errors.description} isLong
                        className="md:col-span-2" />
                    {/* not drawn: the three fields the public pages read besides the description */}
                    <DashboardField label="What we take" name="examples" autoComplete="off" defaultValue={category?.examples.join(", ")}
                        error={errors.examples} note="A comma between each: Jam jars, Sauce bottles"
                        className="md:col-span-2" />
                    <DashboardField label="What it becomes (optional)" name="becomes" autoComplete="off" defaultValue={category?.becomes} />
                    <DashboardField label="Why it helps (optional)" name="impact" autoComplete="off" defaultValue={category?.impact} />
                </div>

                {isInUse &&
                    <p className="card-text text-muted-foreground">
                        {category.requestCount.toLocaleString("en-US")} {category.requestCount === 1 ? "request uses" : "requests use"} this, so it can be turned off but not deleted.
                    </p>
                }

                <div className="flex flex-wrap gap-3">
                    <Button type="submit" disabled={saving || uploading}>
                        {saving && <LoaderCircle className="animate-spin" />}
                        {saving ? "Saving…" : category ? "Save Changes" : "Add Category"}
                    </Button>
                    {isInUse && category.isActive && <Button type="button" variant="destructive" onClick={onTurnOff}>Turn Off</Button>}
                    {category && !isInUse && <Button type="button" variant="destructive" onClick={onDelete}>Delete Category</Button>}
                </div>
            </form>
        </Popup>
    )
}
