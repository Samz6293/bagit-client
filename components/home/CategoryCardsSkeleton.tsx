import CategoryCardSkeleton from "@/components/home/CategoryCardSkeleton";

// same grid as CategoryCards
export default function CategoryCardsSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-4
            md:grid-cols-2 md:gap-5 xl:grid-cols-4 xl:gap-6">
            {[1, 2, 3, 4].map((number) =>
                <CategoryCardSkeleton key={number} />
            )}
        </div>
    )
}
