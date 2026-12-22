import { PaymentStatus, RequestStatus } from "@/types/request";

// the only place request statuses are written: their label and tag colours
// the order is the order a request moves in, so the Status filter lists them the same way
export const requestStatuses: { value: RequestStatus, label: string, tag: string }[] = [
    { value: "REQUESTED", label: "Requested", tag: "bg-sun text-sun-foreground" },
    { value: "APPROVED", label: "Approved", tag: "bg-secondary text-secondary-foreground" },
    { value: "SCHEDULED", label: "Scheduled", tag: "bg-secondary text-secondary-foreground" },
    { value: "COLLECTED", label: "Collected", tag: "bg-secondary text-secondary-foreground" },
    { value: "AWAITING_PAYMENT", label: "Awaiting payment", tag: "bg-sun text-sun-foreground" },
    { value: "PAID", label: "Paid", tag: "bg-success text-success-foreground" },
    { value: "COMPLETED", label: "Completed", tag: "bg-success text-success-foreground" },
    { value: "REJECTED", label: "Rejected", tag: "bg-destructive-soft text-destructive" },
    { value: "CANCELLED", label: "Cancelled", tag: "bg-destructive-soft text-destructive" },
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
