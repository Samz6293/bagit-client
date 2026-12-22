import { toast } from "sonner";
import { authHeader } from "@/lib/api/auth";
import { Payment } from "@/types/payment";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// Pay: the server opens a Stripe page for the request's saved price, then the browser goes there
// only the request's id is sent: the amount comes from the server, never from here
// false when it didn't open; tryAgain is what the toast's "Try Again" does
export async function startPayment(requestId: string, tryAgain: () => void) {
    try {
        const res = await fetch(`${baseurl}/payments/checkout`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify({ requestId }),
        });
        const data = await res.json();

        // the server said no (already paid, too small for Stripe): its message says why, so no Try Again
        if (!res.ok) {
            toast.error("The payment page didn’t open", { description: data.message || "You haven’t been charged." });
            return false;
        }

        // assign() leaves our site for Stripe's page, like clicking a link
        window.location.assign(data.url);
        return true;
    }
    catch {
        toast.error("The payment page didn’t open", {
            description: "You haven’t been charged.",
            action: { label: "Try Again", onClick: tryAgain },
        });
        return false;
    }
}

// back from Stripe without paying: the server closes that page and says how it ended
// "FAILED": a card was declined there; "CANCELLED": nobody tried; "PAID": it was paid after all; null: no answer
export async function cancelPayment(requestId: string): Promise<Payment["status"] | null> {
    try {
        const res = await fetch(`${baseurl}/payments/cancel`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...(await authHeader()) },
            body: JSON.stringify({ requestId }),
        });
        if (!res.ok) return null;
        const data = await res.json();
        return data.status;
    }
    catch {
        return null;
    }
}

// the result page after Stripe: the server asks Stripe whether this page was paid
// "not found": not this customer's payment; null: the server didn't answer
export async function getPaymentResult(sessionId: string): Promise<Payment | "not found" | null> {
    try {
        const res = await fetch(`${baseurl}/payments/session/${encodeURIComponent(sessionId)}`, { headers: await authHeader() });
        if (res.status === 404) return "not found";
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// the logged-in customer's payments, newest first, for /dashboard/payments
// null: the server didn't answer, or said no
export async function getMyPayments(): Promise<Payment[] | null> {
    try {
        const res = await fetch(`${baseurl}/payments/mine`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}
