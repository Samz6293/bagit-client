import { Skeleton } from "@/components/ui/skeleton";

// shown while an overview loads: the number cards (nine for the Admin, six for an Operator), then two chart cards
export default function OverviewSkeleton({ cardCount = 9 }: { cardCount?: number }) {
    // [1, 2, … cardCount], one block per number card
    const cards = Array.from({ length: cardCount }, (_, index) => index + 1);

    return (
        <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-2.5
                xs:grid-cols-2 md:grid-cols-3 md:gap-3">
                {cards.map((card) => <Skeleton key={card} className="h-29.5 rounded-card-sm" />)}
            </div>
            <div className="grid grid-cols-1 gap-5
                md:grid-cols-2">
                <Skeleton className="h-75 rounded-card-sm" />
                <Skeleton className="h-75 rounded-card-sm" />
            </div>
        </div>
    )
}
