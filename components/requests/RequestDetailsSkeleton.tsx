import { Skeleton } from "@/components/ui/skeleton";

// shown while Request Details loads: blocks in the page's own layout, no words
export default function RequestDetailsSkeleton() {
    return (
        <div className="flex flex-col gap-6">
            {/* head: heading + line, the button on the right (under them below md) */}
            <div className="flex flex-col gap-4
                md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-3.5">
                    <Skeleton className="w-55 max-w-full h-11 rounded-xl" />
                    <Skeleton className="w-70 max-w-full h-5 rounded-xl" />
                </div>
                <Skeleton className="w-45 h-15 rounded-full" />
            </div>

            {/* the two tags */}
            <div className="flex gap-2.5">
                <Skeleton className="w-26.25 h-8.25 rounded-full" />
                <Skeleton className="w-20.25 h-8.25 rounded-full" />
            </div>

            {/* cards on the left, Progress on the right at xl */}
            <div className="flex flex-col gap-5
                xl:flex-row xl:items-start">
                <div className="flex flex-col flex-1 gap-5">
                    <Skeleton className="h-56 rounded-card-sm" />
                    <Skeleton className="h-53.25 rounded-card-sm" />
                    <Skeleton className="h-29.5 rounded-card-sm" />
                </div>
                <Skeleton className="h-111.5 rounded-card-sm
                    xl:w-75" />
            </div>
        </div>
    )
}
