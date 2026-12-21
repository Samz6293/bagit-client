"use client";
import { XIcon } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";

// the dashboard's popup: title + close icon, then whatever the popup holds, 20 apart
// shadcn's dialog slides up from the bottom on phones (Category details); this one stays a centred box, 20 from each edge
export default function Popup({ open, onOpenChange, title, children }: { open: boolean, onOpenChange: (open: boolean) => void, title: string, children: React.ReactNode }) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {/* only the phone layout changes here; from md, dialog.tsx already centres it, 560 wide */}
            <DialogContent showCloseButton={false} className="inset-x-5 top-1/2 bottom-auto -translate-y-1/2 bg-background border-line rounded-card">
                <div className="flex flex-col gap-5 p-7">
                    {/* title + close */}
                    <div className="flex items-start gap-4">
                        <DialogTitle className="flex-1 popup-title wrap-anywhere">{title}</DialogTitle>
                        <DialogClose className="shrink-0 cursor-pointer hover:opacity-70">
                            {/* lucide draws the cross across half its box, so a 36 icon gives the design's 18 cross */}
                            <XIcon className="size-9" strokeWidth={2.6} absoluteStrokeWidth />
                            <span className="sr-only">Close</span>
                        </DialogClose>
                    </div>

                    {children}
                </div>
            </DialogContent>
        </Dialog>
    )
}
