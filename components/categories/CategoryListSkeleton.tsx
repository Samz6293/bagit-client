import { Skeleton } from "@/components/ui/skeleton";

// same grid as CategoryList, same shape as CategoryRow
export default function CategoryListSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4
            md:grid-cols-2 md:gap-5 xl:grid-cols-1 xl:gap-6">
            {[1, 2, 3, 4].map((number) =>
                <div key={number} className="flex flex-col bg-card rounded-card overflow-hidden
                    xl:flex-row xl:min-h-60">
                    <Skeleton className="h-45 rounded-none
                        xl:w-60 xl:h-auto" />

                    {/* name, description, examples, Details */}
                    <div className="flex flex-1 flex-col gap-3 pt-6.5 px-6 pb-2
                        xl:py-9 xl:pl-9">
                        <Skeleton className="h-11 w-1/2" />
                        <Skeleton className="h-14.5
                            xl:h-7.25" />
                        <Skeleton className="h-13.5
                            xl:h-6.75" />
                        <Skeleton className="h-5.5 w-16" />
                    </div>

                    {/* price + button */}
                    <div className="flex flex-col justify-center gap-4 pt-3 px-6 pb-7
                        xl:gap-4.5 xl:w-65 xl:py-9 xl:pl-3 xl:pr-9">
                        <Skeleton className="h-11.5 w-40" />
                        <Skeleton className="h-14 w-46 rounded-full" />
                    </div>
                </div>
            )}
        </div>
    )
}
