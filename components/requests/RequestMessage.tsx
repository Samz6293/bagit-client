import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import MessageBag from "@/components/shared/MessageBag";

// takes the whole page's place: a request we can't find (onTryAgain missing), or a server that didn't answer
// isJob: the Operator's job page, which says "job" and goes back to My Jobs
export default function RequestMessage({ onTryAgain, isJob = false }: { onTryAgain?: () => void, isJob?: boolean }) {
    const isServerDown = !!onTryAgain;
    const noun = isJob ? "job" : "request";
    const back = isJob ? { href: "/operator/requests", label: "Go to My Jobs" } : { href: "/dashboard/requests", label: "Go to My Requests" };

    return (
        <div className="flex flex-col items-center gap-4 bg-card py-14 px-6 rounded-card-sm text-center">
            <MessageBag isServerDown={isServerDown} className="size-60" />

            {isServerDown ?
                <>
                    <h1 className="empty-title">We can’t load this {noun}</h1>
                    <p className="list-message-text font-medium text-muted-foreground">Our server isn’t answering. It’s nothing you did. Please try again in a few minutes.</p>
                </>
                :
                <>
                    <h1 className="empty-title">We can’t find that {noun}</h1>
                    <p className="list-message-text font-medium text-muted-foreground">The link may be old, or the number may have a typing mistake.</p>
                </>
            }

            {/* 16 apart side by side, 12 when they wrap */}
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-3">
                {onTryAgain && <Button onClick={onTryAgain}>Try Again</Button>}
                <Link href={back.href} className={buttonVariants({ variant: isServerDown ? "outline" : "default" })}>{back.label}</Link>
            </div>
        </div>
    )
}
