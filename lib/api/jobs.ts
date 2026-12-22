import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { formatPickupDay } from "@/lib/pickup";
import { formatPrice } from "@/lib/price";
import { RequestDetails } from "@/types/request";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the logged-in operator's jobs, newest first, for My Jobs and Recycling; null: the server didn't answer, or said no
export async function getMyJobs(): Promise<RequestDetails[] | null> {
    try {
        const res = await fetch(`${baseurl}/requests/jobs`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// one of the operator's jobs; "not found": a wrong id, or someone else's job (the server answers both with 404)
export async function getMyJob(id: string): Promise<RequestDetails | "not found" | null> {
    try {
        const res = await fetch(`${baseurl}/requests/jobs/${id}`, { headers: await authHeader() });
        if (res.status === 404) return "not found";
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// every step sends the same way and fails the same way, like the Admin's actions in requests.ts
// "done"; "stale": the job moved on meanwhile (the Admin cancelled it), so the page should load it again; "failed"
async function sendJobStep(path: string, body: object, tryAgain: () => void): Promise<"done" | "stale" | "failed"> {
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

        // the server's own checks said no: its message says what to fix, so no Try Again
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

// "Nadia", for the toasts
const firstName = (job: RequestDetails) => job.customer.name.split(" ")[0];

// 1. Save Date: APPROVED becomes SCHEDULED
export async function scheduleJob(job: RequestDetails, pickupDate: string, timeSlot: string, tryAgain: () => void) {
    const result = await sendJobStep(`${job._id}/schedule`, { pickupDate, timeSlot }, tryAgain);
    if (result === "done") toast.success(`${job.requestNumber} is scheduled`, { description: `${firstName(job)} will see you’re coming on ${formatPickupDay(pickupDate)}.` });
    return result;
}

// what Save Weight sends
export interface WeighInput {
    items: { categoryId: string, actualWeight: number }[]
    collectedDate: string
    proofImage: string
    operatorNote: string
}

// 2. Save Weight: SCHEDULED becomes COLLECTED; a COLLECTED job can be weighed again until the price is confirmed
export async function weighJob(job: RequestDetails, weighed: WeighInput, tryAgain: () => void) {
    const result = await sendJobStep(`${job._id}/weigh`, weighed, tryAgain);
    if (result === "done") toast.success(`${job.requestNumber} is weighed`, { description: "Check the final price, then confirm it." });
    return result;
}

// 3. Confirm Price: COLLECTED becomes AWAITING_PAYMENT; the server works out the price, so the toast names the one it saw
export async function confirmJob(job: RequestDetails, price: number, tryAgain: () => void) {
    const result = await sendJobStep(`${job._id}/confirm`, {}, tryAgain);
    if (result === "done") toast.success(`${job.requestNumber} is ready to pay`, { description: `${firstName(job)} can pay ${formatPrice(price)} now.` });
    return result;
}

// one kind's line in the recycling form, as Save and Mark as Completed send it
export interface SortingInput {
    categoryId: string
    recycledWeight: number
    notRecycledWeight: number
    centerName: string
    note: string
}

// 4. Save keeps the sorting so far; Mark as Completed (isComplete) needs every kind to add up, then PAID becomes COMPLETED
export async function saveSorting(job: RequestDetails, items: SortingInput[], isComplete: boolean, tryAgain: () => void) {
    const result = await sendJobStep(`${job._id}/recycling`, { items, complete: isComplete }, tryAgain);
    if (result === "done" && isComplete) toast.success(`${job.requestNumber} is completed`, { description: `${firstName(job)} can see what got recycled.` });
    if (result === "done" && !isComplete) toast.success("Your sorting is saved", { description: "Finish it and mark it as completed when it all adds up." });
    return result;
}
