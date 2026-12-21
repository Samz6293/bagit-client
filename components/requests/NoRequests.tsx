import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import MessageBag from "@/components/shared/MessageBag";

// takes the list card's place in My Requests when the customer hasn't asked for a pickup yet
export default function NoRequests() {
    return (
        <div className="flex flex-col items-center gap-4 bg-card py-14 px-6 rounded-card-sm text-center">
            {/* the dashed empty bag, the same one the Categories page shows */}
            <MessageBag isServerDown={false} className="size-60" />
            <h2 className="empty-title">No requests yet</h2>
            <p className="list-message-text text-muted-foreground font-medium">Ask for a pickup and it will show up here.</p>
            <Link href="/dashboard/request-pickup" className={buttonVariants()}>Request Pickup</Link>
        </div>
    )
}
