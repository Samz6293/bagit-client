import { SelectOption } from "@/components/dashboard/DashboardSelect";

// the same five times as timeSlots in the server's models/request.js; change both together
export const timeSlots = ["8 am to 10 am", "10 am to 12 pm", "12 pm to 2 pm", "2 pm to 4 pm", "4 pm to 6 pm"];

// how far ahead a pickup can be booked; the server allows the same
const daysAhead = 14;

// "20 Dec 2026"
export function formatDay(date: Date) {
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// "19 Dec", from a pickup date as the server keeps it ("2026-12-19"), for the cancel popup, toasts and Progress
// new Date("2026-12-19") is midnight UTC, so it is shown in UTC too: west of UTC it would otherwise be the 18th
export function formatPickupDay(pickupDate: string) {
    return new Date(pickupDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

// "19 Dec 2026", the same way, for the Pickup card
export function formatPickupDate(pickupDate: string) {
    return new Date(pickupDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// one day as a select option, so many days from today (negative: before today), in the user's own time zone
// value is "2026-12-20", what the server reads; label is "20 Dec 2026", what people read
function dayOption(offset: number): SelectOption {
    const day = new Date();
    day.setDate(day.getDate() + offset);
    // padStart turns 3 into "03"; getMonth counts from 0, so +1
    const value = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
    return { value, label: formatDay(day) };
}

// tomorrow and the 13 days after it, for Request Pickup
export function getPickupDays(): SelectOption[] {
    return Array.from({ length: daysAhead }, (_, index) => dayOption(index + 1));
}

// today and the 14 days after it, for the Operator's "Set the pickup date"; the server allows the same
export function getScheduleDays(): SelectOption[] {
    return Array.from({ length: daysAhead + 1 }, (_, index) => dayOption(index));
}

// today and the 13 days before it, newest first, for "Collected on": waste is weighed once it's picked up
export function getCollectedDays(): SelectOption[] {
    return Array.from({ length: daysAhead }, (_, index) => dayOption(-index));
}
