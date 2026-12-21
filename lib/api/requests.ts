import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { photoError } from "@/lib/validate";
import { RequestInput, RequestListItem } from "@/types/request";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// sends a new pickup request; returns its _id and number for the "It’s in the bag" popup, or null when it didn't send
// tryAgain is what the toast's "Try Again" does: the form sends the same request again
export async function sendRequest(request: RequestInput, tryAgain: () => void): Promise<{ _id: string, requestNumber: string } | null> {
    try {
        const res = await fetch(`${baseurl}/requests`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(request),
        });
        const data = await res.json();

        if (!res.ok) {
            // the server's own checks said no (an area that just closed): its message says what to fix, so no Try Again
            toast.error("That didn’t send", { description: data.message || "Your request is still here." });
            return null;
        }

        // no toast: the popup is the confirmation
        return { _id: data._id, requestNumber: data.requestNumber };
    }
    catch {
        toast.error("That didn’t send", {
            description: "Your request is still here.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return null;
    }
}

// uploads a waste photo to imgbb through /api/upload and returns its link, or null when it didn't work
// one toast the whole way: Busy while it uploads, then Added or the problem (passing the same id replaces it)
export async function uploadWastePhoto(photo: File): Promise<string | null> {
    const message = photoError(photo);
    if (message) {
        toast.error("That photo won’t work", { description: message });
        return null;
    }

    const toastId = toast.loading(`Adding ${photo.name}…`);
    try {
        const formData = new FormData();
        formData.append("photo", photo);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) {
            toast.error("That photo didn’t upload", { id: toastId, description: data.message || "Please try again." });
            return null;
        }

        toast.success(`${photo.name} is added`, { id: toastId });
        return data.url;
    }
    catch {
        toast.error("That photo didn’t upload", { id: toastId, description: "Check your connection and try again." });
        return null;
    }
}

// the logged-in customer's own requests, newest first, for My Requests; runs in the browser, because the token comes from the login there
// null: the server didn't answer, or said no
export async function getMyRequests(): Promise<RequestListItem[] | null> {
    try {
        const res = await fetch(`${baseurl}/requests/mine`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}
