import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { photoError } from "@/lib/validate";

// what the profile form can change; the email never changes, and the role can't be sent at all
export interface ProfileChanges {
    name: string
    phone: string
    address?: string
}

// saves the logged-in user's profile through Better Auth, which keeps the users
// tryAgain is what the toast's "Try Again" does: the form sends the same changes again
export async function saveProfile(changes: ProfileChanges, tryAgain: () => void) {
    try {
        const { error } = await authClient.updateUser(changes);

        if (error) {
            // the server's own checks said no: its message says what to fix, so no Try Again
            toast.error("That didn’t save", { description: error.message || "Your changes are still here." });
            return false;
        }

        toast.success("Your profile is saved");
        return true;
    }
    catch {
        toast.error("That didn’t save", {
            description: "Your changes are still here.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return false;
    }
}

// uploads a new profile photo to imgbb through /api/upload, then saves its link as the user's image
// one toast the whole way: Busy while it uploads, then Saved or the problem (passing the same id replaces it)
export async function changePhoto(photo: File) {
    const message = photoError(photo);
    if (message) {
        toast.error("That photo won’t work", { description: message });
        return false;
    }

    const toastId = toast.loading(`Adding ${photo.name}…`);
    try {
        const formData = new FormData();
        formData.append("photo", photo);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) {
            toast.error("That didn’t save", { id: toastId, description: data.message || "Please try again." });
            return false;
        }

        const { error } = await authClient.updateUser({ image: data.url });
        if (error) {
            toast.error("That didn’t save", { id: toastId, description: error.message || "Please try again." });
            return false;
        }

        toast.success("Your profile is saved", { id: toastId });
        return true;
    }
    catch {
        toast.error("That didn’t save", { id: toastId, description: "Check your connection and try again." });
        return false;
    }
}
