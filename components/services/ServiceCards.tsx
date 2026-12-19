import ServiceCard from "@/components/services/ServiceCard";
import CategoryMessage from "@/components/shared/CategoryMessage";
import { getActiveCategories } from "@/lib/api/categories";

// one service per active category
export default async function ServiceCards() {
    const categories = await getActiveCategories();

    if (!categories) {
        return <CategoryMessage isServerDown={true} heading="We can’t load our services"
            text="Our server isn’t answering. It’s nothing you did. Please try again in a few minutes." />;
    }
    if (categories.length === 0) {
        return <CategoryMessage isServerDown={false} heading="Nothing to collect just yet"
            text="We’re not taking any waste types right now. New services will show up here as they’re added." />;
    }

    return (
        <div className="grid grid-cols-1 gap-4
            md:gap-5 xl:grid-cols-2 xl:gap-6">
            {categories.map((category) =>
                <ServiceCard key={category._id} category={category} />
            )}
        </div>
    )
}
