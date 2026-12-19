import { Skeleton } from "@/components/ui/skeleton";

// same shape as CategoryCard
export default function CategoryCardSkeleton() {
    return (
        <div className="flex flex-col bg-card rounded-card-sm overflow-hidden">
            <Skeleton className="h-47.5 rounded-none" />

            {/* name, description, link */}
            <div className="flex flex-col gap-2 pt-5.5 px-6 pb-6.5">
                <Skeleton className="h-7 w-1/2" />
                <Skeleton className="h-12.5 w-full" />
                <Skeleton className="h-5 w-24" />
            </div>
        </div>
    )
}
