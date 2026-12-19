import { Skeleton } from "@/components/ui/skeleton";

// same shape as WhyRecyclingMatters
export default function WhyRecyclingMattersSkeleton() {
    return (
        <section className="section-y bg-card">
            <div className="content-box">
                {/* heading + intro */}
                <div className="flex flex-col gap-5.5">
                    <Skeleton className="h-11.5 w-3/4
                        md:h-13.5 xl:h-15.5 xl:w-1/2" />
                    <Skeleton className="h-21
                        md:h-15.5 md:max-w-140 xl:h-16.5 xl:max-w-160" />
                </div>

                {/* rows */}
                <div className="mt-8
                    md:mt-12">
                    {[1, 2, 3, 4].map((number) =>
                        <div key={number} className="border-t py-5.5
                            md:py-6.5">
                            <Skeleton className="h-28
                                md:h-15.5 xl:h-16.5" />
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
