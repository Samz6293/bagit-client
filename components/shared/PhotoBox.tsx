"use client";
import { useRef } from "react";
import { LoaderCircle } from "lucide-react";

// the dashed "Add a photo" box: Request Pickup's step 2, the operator and category popups; once a photo is added it shows the file's name, and pressing it again swaps the photo
// the upload itself is the form's job: this only hands over the picked file
// label and error: for the category popup, where the picture is needed ("Picture", "Add a picture.")
export default function PhotoBox({ id, fileName, uploading, onPick, label = "Photo (optional)", emptyText = "Add a photo", error, className }: { id: string, fileName: string, uploading: boolean, onPick: (photo: File) => void, label?: string, emptyText?: string, error?: string, className?: string }) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const photo = e.target.files?.[0];
        // empty the input, so picking the same photo again still counts as a change
        e.target.value = "";
        if (photo) onPick(photo);
    };

    return (
        <div className={className}>
            <p className="dashboard-label font-bold">{label}</p>

            {/* the file picker is hidden; the box opens it, because a file input can't be styled */}
            <input ref={inputRef} id={id} type="file" accept="image/jpeg,image/png" onChange={handleChange} hidden />
            <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()}
                className={`flex items-center justify-center gap-2.5 w-full h-14 bg-card border-2 border-dashed mt-2 px-3.5 rounded-xl card-text font-bold cursor-pointer
                    ${error ? "border-destructive" : "border-foreground"}
                    hover:bg-secondary disabled:opacity-60`}>
                {uploading && <LoaderCircle className="shrink-0 size-5 animate-spin" />}
                {/* truncate cuts a long file name with "…" instead of widening the box */}
                <span className="truncate">{uploading ? "Uploading…" : fileName || emptyText}</span>
            </button>

            {/* the same message line as the fields beside it, so they line up; it holds the error when there is one */}
            <p className="min-h-5.5 mt-2 text-destructive leading-5.5 font-semibold">{error}</p>
        </div>
    )
}
