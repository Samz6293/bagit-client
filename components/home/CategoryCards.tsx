import CategoryCard from "@/components/home/CategoryCard";
import { getActiveCategories } from "@/lib/api/categories";

export default async function CategoryCards() {
    const categories = await getActiveCategories();

    if (!categories) return (
        <p className="hero-intro text-muted-foreground">
            We can’t load this right now. Please try again in a few minutes.
        </p>
    );

    if (categories.length === 0) return (
        <p className="hero-intro text-muted-foreground">
            We’re not taking any waste types right now. Please check back soon.
        </p>
    );

    return (
        // 1 / 2 / 4 columns
        <div className="grid grid-cols-1 gap-4
            md:grid-cols-2 md:gap-5 xl:grid-cols-4 xl:gap-6">
            {categories.map((category) =>
                <CategoryCard key={category._id} category={category} />
            )}
        </div>
    )
}
