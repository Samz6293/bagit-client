import { processingStatuses } from "@/lib/status";

// a paid job's sorting as a tag on the Recycling page: Pending until it's completed, then Processed
export default function ProcessingTag({ isProcessed }: { isProcessed: boolean }) {
    const item = processingStatuses[isProcessed ? "PROCESSED" : "PENDING"];

    return (
        <span className={`inline-flex items-center h-8.25 px-3.5 rounded-full text-base font-bold whitespace-nowrap ${item.tag}`}>
            {item.label}
        </span>
    )
}
