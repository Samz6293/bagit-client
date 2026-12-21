import { Skeleton } from "@/components/ui/skeleton";

const rows = [1, 2, 3, 4, 5, 6];

// shown while a dashboard list loads: the list card, a filter bar, and six rows of two lines with a tag
export default function ListSkeleton() {
    return (
        <div className="bg-background border-line p-6 rounded-card-sm">
            <Skeleton className="h-14 rounded-xl" />

            {rows.map((row) =>
                <div key={row} className="flex items-center justify-between gap-4 mt-6">
                    <div className="flex flex-col gap-2.5">
                        <Skeleton className="h-4.5 w-24" />
                        <Skeleton className="h-4.5 w-36" />
                    </div>
                    <Skeleton className="h-8 w-24 rounded-full" />
                </div>
            )}
        </div>
    )
}
