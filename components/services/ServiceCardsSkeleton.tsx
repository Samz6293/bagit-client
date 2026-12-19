import { Skeleton } from "@/components/ui/skeleton";

// same grid as ServiceCards, same shape as ServiceCard
export default function ServiceCardsSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4
            md:gap-5 xl:grid-cols-2 xl:gap-6">
            {[1, 2, 3, 4].map((number) =>
                <div key={number} className="flex flex-col bg-card rounded-card overflow-hidden
                    md:flex-row md:min-h-60">
                    <Skeleton className="h-45 rounded-none
                        md:w-47.5 md:h-auto" />

                    {/* name, text, link */}
                    <div className="flex flex-1 flex-col justify-center gap-2.5 py-7.5 px-7">
                        <Skeleton className="h-8.5 w-2/3" />
                        <Skeleton className="h-20.25
                            md:h-13.5 xl:h-20.25" />
                        <Skeleton className="h-5.5 w-32" />
                    </div>
                </div>
            )}
        </div>
    )
}
