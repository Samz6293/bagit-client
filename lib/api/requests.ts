import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { formatPickupDay } from "@/lib/pickup";
import { photoError } from "@/lib/validate";
import { RequestDetails, RequestInput, RequestListItem, RequestStatus } from "@/types/request";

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

// one of the logged-in customer's requests, for Request Details; runs in the browser, like getMyRequests
// "not found": a wrong id, or someone else's request (the server answers both with 404)
// null: the server didn't answer, or said something else
export async function getMyRequest(id: string): Promise<RequestDetails | "not found" | null> {
    try {
        const res = await fetch(`${baseurl}/requests/${id}`, { headers: await authHeader() });
        if (res.status === 404) return "not found";
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// cancels one of the customer's requests; true when it worked, so Request Details loads it again
// the toasts name the day once the Operator has set it (SCHEDULED), so request carries what they need
// tryAgain is what the toast's "Try Again" does: the page cancels again
export async function cancelRequest(
    request: { _id: string, requestNumber: string, status: RequestStatus, pickupDate: string },
    tryAgain: () => void,
) {
    const isDateSet = request.status === "SCHEDULED";
    const day = formatPickupDay(request.pickupDate);

    try {
        const res = await fetch(`${baseurl}/requests/${request._id}/cancel`, { method: "PATCH", headers: await authHeader() });
        const data = await res.json();

        // 409: the status moved on (collected, or already cancelled in another tab); trying again won't help
        if (res.status === 409) {
            toast.error("It’s too late to cancel", { description: data.message });
            return false;
        }

        // any other no (logged out, not found): the server's message says why, so no Try Again
        if (!res.ok) {
            toast.error("That didn’t cancel", { description: data.message || "Please try again." });
            return false;
        }

        toast.success(`${request.requestNumber} is cancelled`, {
            description: isDateSet ? `We won’t come on ${day}.` : "We won’t come for this one.",
        });
        return true;
    }
    catch {
        toast.error("That didn’t cancel", {
            description: isDateSet ? `We’re still coming on ${day}.` : "Your request is still open.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return false;
    }
}

// every request from every customer, newest first, for the Admin's Requests page
// null: the server didn't answer, or said no
export async function getAllRequests(): Promise<RequestDetails[] | null> {
    try {
        const res = await fetch(`${baseurl}/requests/all`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// the Admin's three actions share how they send and what goes wrong; each one only adds its own path, body and toast
// "done", "stale": the request moved on (another Admin, the customer cancelled), so the list should load again; "failed"
async function sendAdminAction(path: string, body: object, tryAgain: () => void): Promise<"done" | "stale" | "failed"> {
    try {
        const res = await fetch(`${baseurl}/requests/${path}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify(body),
        });
        const data = await res.json();

        if (res.status === 409) {
            toast.error("That didn’t save", { description: data.message });
            return "stale";
        }

        if (!res.ok) {
            toast.error("That didn’t save", { description: data.message || "Please try again." });
            return "failed";
        }

        return "done";
    }
    catch {
        toast.error("That didn’t save", {
            description: "Nothing has changed yet.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return "failed";
    }
}

// Approve and Assign, or Save Operator on an approved request
export async function assignOperator(request: RequestDetails, operator: { _id: string, name: string }, tryAgain: () => void) {
    const result = await sendAdminAction(`${request._id}/assign`, { operatorId: operator._id }, tryAgain);
    if (result === "done") {
        // the design says "We’ve told him and Sara."; that waits for notifications, which nothing sends yet
        toast.success(`${operator.name.split(" ")[0]} will collect ${request.requestNumber}`, { description: "It’s in their jobs now." });
    }
    return result;
}

// Reject Request: the customer reads the reason on their Request Details
export async function rejectRequest(request: RequestDetails, reason: string, tryAgain: () => void) {
    const result = await sendAdminAction(`${request._id}/reject`, { reason }, tryAgain);
    if (result === "done") {
        toast.success(`${request.requestNumber} is turned down`, { description: `${request.customer.name.split(" ")[0]} will see your reason.` });
    }
    return result;
}

// Cancel Request by the Admin, before collection; the same route the customer uses
export async function cancelRequestAsAdmin(request: RequestDetails, tryAgain: () => void) {
    const result = await sendAdminAction(`${request._id}/cancel`, {}, tryAgain);
    if (result === "done") {
        toast.success(`${request.requestNumber} is cancelled`, { description: `${request.customer.name.split(" ")[0]} will see it’s cancelled.` });
    }
    return result;
}
