import CategoryCard from "@/components/home/CategoryCard";
import { getActiveCategories } from "@/lib/api/categories";

// TODO: wrap in <Suspense> with a CategoryCardSkeleton when the real fetch replaces the mock
export default async function WhatWeTake() {
    const categories = await getActiveCategories();

    return (
        <section className="section-y">
            <div className="content-box">
                <h2 className="heading-section">What we take</h2>

                {/* 1 / 2 / 4 columns */}
                <div className="grid grid-cols-1 gap-4 mt-8
                    md:grid-cols-2 md:gap-5 md:mt-11 xl:grid-cols-4 xl:gap-6">
                    {categories.map((category) =>
                        <CategoryCard key={category._id} category={category} />
                    )}
                </div>
            </div>
        </section>
    )
}
