import Link from "next/link";
import MessageBag from "@/components/categories/MessageBag";
import TryAgainButton from "@/components/shared/TryAgainButton";
import { buttonVariants } from "@/components/ui/button";

// shown in place of the list: the server is down, or no category is active
export default function CategoryMessage({ isServerDown }: { isServerDown: boolean }) {
    return (
        <div className="flex flex-col bg-card rounded-card overflow-hidden
            md:flex-row md:min-h-90">
            {/* picture: on top on mobile, on the left from md */}
            <div className="flex shrink-0 items-center justify-center h-75 bg-secondary
                md:w-65 md:h-auto xl:w-90">
                <MessageBag isServerDown={isServerDown} className="size-60" />
            </div>

            {/* heading, text, buttons */}
            <div className="flex flex-1 flex-col justify-center gap-4 py-7 px-6
                md:py-8 md:px-9 xl:py-10 xl:px-16">
                <h2 className="message-title">
                    {isServerDown ? "We can’t load the list" : "Nothing to bag just yet"}
                </h2>
                <p className="text-xl leading-7.5 text-muted-foreground">
                    {isServerDown ?
                        "Our server isn’t answering. It’s nothing you did. Please try again in a few minutes."
                        :
                        "We’re not taking any waste types right now. New ones will show up here as soon as they’re added."
                    }
                </p>

                {/* buttons: stacked and full width on mobile, one row from md */}
                <div className="flex flex-col gap-4 pt-4
                    md:flex-row">
                    {isServerDown && <TryAgainButton />}
                    <Link href="/" className={buttonVariants({ variant: isServerDown ? "outline" : "default" })}>
                        Go to Home
                    </Link>
                </div>
            </div>
        </div>
    )
}
