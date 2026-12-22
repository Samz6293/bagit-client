import { Skeleton } from "@/components/ui/skeleton";

const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// shown while the Admin's overview loads: the number cards, then two chart cards
export default function OverviewSkeleton() {
    return (
        <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-2.5
                md:grid-cols-3 md:gap-3">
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
