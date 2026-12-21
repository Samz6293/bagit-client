"use client";
import Link from "next/link";
import { bag } from "@/components/shared/MessageBag";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

// "It’s in the bag": shown once a request is saved, with its number; closing it empties the form for the next one
// sent is null while there's nothing to show
export default function RequestSentPopup({ sent, onClose }: { sent: { _id: string, requestNumber: string } | null, onClose: () => void }) {
    return (
        <Dialog open={!!sent} onOpenChange={(open) => !open && onClose()}>
            {/* the same box as Popup, without its title row: this one has a picture and centred words */}
            <DialogContent showCloseButton={false} className="inset-x-5 top-1/2 bottom-auto -translate-y-1/2 bg-background border-line rounded-card">
                <div className="flex flex-col items-center gap-4.5 pt-9 px-7 pb-8 text-center">
                    {/* the bag with a tick, 148 by 178 */}
                    <svg viewBox="0 0 184 222" className="w-37 h-44.5" aria-hidden="true">
                        <path className="fill-primary" d={bag} />
                        <path className="fill-none stroke-primary-foreground" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" d="M66 143L84 161L120 125" />
                    </svg>

                    <DialogTitle className="sent-title">It’s in the bag</DialogTitle>
                    <DialogDescription className="list-message-text text-muted-foreground">
                        Your request number is {sent?.requestNumber}. We’ll tell you as soon as it’s approved.
                    </DialogDescription>

                    {/* side by side, or stacked when there isn't room */}
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link href={`/dashboard/requests/${sent?._id}`} className={buttonVariants()}>See My Request</Link>
                        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>Go to Overview</Link>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
