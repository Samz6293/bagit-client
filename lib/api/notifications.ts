import { authHeader } from "@/lib/api/auth";
import { Notification } from "@/types/notification";

const baseurl = process.env.NEXT_PUBLIC_SERVER_URL;

// the logged-in person's newest notifications; null: the server didn't answer
export async function getMyNotifications(): Promise<Notification[] | null> {
    try {
        const res = await fetch(`${baseurl}/notifications`, { headers: await authHeader() });
        if (!res.ok) return null;
        return await res.json();
    }
    catch {
        return null;
    }
}

// no toasts: reading a notification is quiet, and the bell already shows the change
export async function readAllNotifications() {
    try {
        const res = await fetch(`${baseurl}/notifications/read`, { method: "PATCH", headers: await authHeader() });
        return res.ok;
    }
    catch {
        return false;
    }
}

export async function readNotification(id: string) {
    try {
        const res = await fetch(`${baseurl}/notifications/${id}/read`, { method: "PATCH", headers: await authHeader() });
        return res.ok;
    }
    catch {
        return false;
    }
}
