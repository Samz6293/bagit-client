import { Skeleton } from "@/components/ui/skeleton";

// the three step cards while categories and areas load: the cards, the address row and the date row
export default function RequestPickupSkeleton() {
    return (
        <div className="flex flex-col gap-5">
            {/* step 1: title + four cards */}
            <div className="flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm">
                <Skeleton className="h-9.5 w-72 max-w-full rounded-full" />
                <div className="grid grid-cols-1 gap-2.5
                    xs:grid-cols-2 md:grid-cols-4">
                    {[1, 2, 3, 4].map((number) =>
                        <Skeleton key={number} className="h-48 rounded-pick" />
                    )}
                </div>
            </div>

            {/* steps 2 and 3: title + two rows of fields */}
            {[1, 2].map((card) =>
                <div key={card} className="flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm">
                    <Skeleton className="h-9.5 w-56 max-w-full rounded-full" />
                    <div className="grid grid-cols-1 gap-x-3
                        md:grid-cols-2">
                        {[1, 2].map((number) =>
                            <div key={number} className="pb-7.5">
                                <Skeleton className="h-5.5 w-32" />
                                <Skeleton className="h-14 mt-2 rounded-xl" />
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}
