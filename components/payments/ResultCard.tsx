import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

// the message card the whole page shows, in the "We can’t find that request" card's style
// button: an action (main); link: a page (main, or second with isSecond); second: one more page (second)
export default function ResultCard({ picture, heading, text, button, link, second }: {
    picture: React.ReactNode
    heading: string
    text: string
    button?: { label: string, onClick: () => void }
    link?: { href: string, label: string, isSecond?: boolean }
    second?: { href: string, label: string }
}) {
    return (
        <div className="flex flex-col items-center gap-4 bg-card py-14 px-6 rounded-card-sm text-center">
            {/* the picture sits in the bag's 240 box, so the card keeps its size while it checks */}
            <div className="flex items-center justify-center size-60 max-w-full">{picture}</div>
            <h1 className="empty-title wrap-anywhere">{heading}</h1>
            <p className="list-message-text font-medium text-muted-foreground">{text}</p>

            {(button || link) &&
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-3">
                    {button && <Button onClick={button.onClick}>{button.label}</Button>}
                    {link && <Link href={link.href} className={buttonVariants({ variant: link.isSecond ? "outline" : "default" })}>{link.label}</Link>}
                    {second && <Link href={second.href} className={buttonVariants({ variant: "outline" })}>{second.label}</Link>}
                </div>
            }
        </div>
    )
}
