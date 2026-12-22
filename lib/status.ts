import { PaymentStatus, RequestStatus } from "@/types/request";

// the only place request statuses are written: their label and tag colours
// the order is the order a request moves in, so the Status filter lists them the same way
// chart: its colour in the Customer's Request status ring, one of chart-1 to chart-5, by the tag's family
export const requestStatuses: { value: RequestStatus, label: string, tag: string, chart: 1 | 2 | 3 | 4 | 5 }[] = [
    { value: "REQUESTED", label: "Requested", tag: "bg-sun text-sun-foreground", chart: 2 },
    { value: "APPROVED", label: "Approved", tag: "bg-secondary text-secondary-foreground", chart: 3 },
    { value: "SCHEDULED", label: "Scheduled", tag: "bg-secondary text-secondary-foreground", chart: 3 },
    { value: "COLLECTED", label: "Collected", tag: "bg-secondary text-secondary-foreground", chart: 3 },
    { value: "AWAITING_PAYMENT", label: "Awaiting payment", tag: "bg-sun text-sun-foreground", chart: 4 },
    { value: "PAID", label: "Paid", tag: "bg-success text-success-foreground", chart: 1 },
    { value: "COMPLETED", label: "Completed", tag: "bg-success text-success-foreground", chart: 1 },
    { value: "REJECTED", label: "Rejected", tag: "bg-destructive-soft text-destructive", chart: 5 },
    { value: "CANCELLED", label: "Cancelled", tag: "bg-destructive-soft text-destructive", chart: 5 },
];

// the payment's own status, kept apart from the request's; the same tag shape, its own colours
export const paymentStatuses: { value: PaymentStatus, label: string, tag: string }[] = [
    { value: "UNPAID", label: "Unpaid", tag: "bg-secondary text-secondary-foreground" },
    { value: "PENDING", label: "Pending", tag: "bg-sun text-sun-foreground" },
    { value: "PAID", label: "Paid", tag: "bg-success text-success-foreground" },
    { value: "FAILED", label: "Failed", tag: "bg-destructive-soft text-destructive" },
];

// how far a paid job's sorting has got, on the Recycling page: Pending until it's marked as completed
export const processingStatuses = {
    PENDING: { label: "Pending", tag: "bg-sun text-sun-foreground" },
    PROCESSED: { label: "Processed", tag: "bg-success text-success-foreground" },
};
