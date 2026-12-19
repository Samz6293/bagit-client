import { Skeleton } from "@/components/ui/skeleton";

// same shape as WhatWillItCost
export default function WhatWillItCostSkeleton() {
    return (
        <section className="pt-18
            md:pt-22 xl:pt-28">
            <div className="content-box flex flex-col gap-8
                md:gap-10 xl:flex-row xl:items-center xl:justify-between">
                {/* heading + text */}
                <div className="flex flex-col gap-5.5
                    xl:w-125">
                    <Skeleton className="h-11.5 w-3/4
                        md:h-13.5 xl:h-15.5" />
                    <Skeleton className="h-23.25 w-full
                        md:h-15.5 xl:h-23.25" />
                </div>

                {/* calculator */}
                <Skeleton className="h-84 rounded-panel
                    md:h-92 xl:w-145" />
            </div>
        </section>
    )
}
