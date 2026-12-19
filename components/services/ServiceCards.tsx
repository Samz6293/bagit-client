import CategoryMessage from "@/components/categories/CategoryMessage";
import ServiceCard from "@/components/services/ServiceCard";
import { getActiveCategories } from "@/lib/api/categories";

// one service per active category
export default async function ServiceCards() {
    const categories = await getActiveCategories();

    if (!categories) return <CategoryMessage isServerDown={true} />;
    if (categories.length === 0) return <CategoryMessage isServerDown={false} />;

    return (
        <div className="grid grid-cols-1 gap-4
            md:gap-5 xl:grid-cols-2 xl:gap-6">
            {categories.map((category) =>
                <ServiceCard key={category._id} category={category} />
            )}
        </div>
    )
}
