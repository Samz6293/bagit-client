import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import MessageBag from "@/components/shared/MessageBag";

// takes the list card's place in Payments before the customer has paid for anything; the "No requests yet" card's style
export default function NoPayments() {
    return (
        <div className="flex flex-col items-center gap-4 bg-card py-14 px-6 rounded-card-sm text-center">
            <MessageBag isServerDown={false} className="size-60" />
            <h2 className="empty-title">No payments yet</h2>
            <p className="list-message-text text-muted-foreground font-medium">Once we’ve weighed a pickup, you pay for it from the request, and it shows up here.</p>
            <Link href="/dashboard/requests" className={buttonVariants()}>See My Requests</Link>
        </div>
    )
}
