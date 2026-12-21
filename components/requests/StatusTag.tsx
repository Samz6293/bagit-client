import { requestStatuses } from "@/lib/status";
import { RequestStatus } from "@/types/request";

// a request's status as a tag, in every list and on the request's page
export default function StatusTag({ status }: { status: RequestStatus }) {
    // every status is in the list; if the server ever sends a new one, show its raw name instead of a wrong label
    const item = requestStatuses.find((item) => item.value === status);

    return (
        <span className={`inline-flex items-center h-8.25 px-3.5 rounded-full text-base font-bold whitespace-nowrap
            ${item ? item.tag : "bg-secondary text-secondary-foreground"}`}>
            {item ? item.label : status}
        </span>
    )
}
