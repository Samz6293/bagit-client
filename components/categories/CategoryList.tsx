import CategoryRow from "@/components/categories/CategoryRow";
import CategoryMessage from "@/components/shared/CategoryMessage";
import { getActiveCategories } from "@/lib/api/categories";

export default async function CategoryList() {
    const categories = await getActiveCategories();

    if (!categories) {
        return <CategoryMessage isServerDown={true} heading="We can’t load the list"
            text="Our server isn’t answering. It’s nothing you did. Please try again in a few minutes." />;
    }
    if (categories.length === 0) {
        return <CategoryMessage isServerDown={false} heading="Nothing to bag just yet"
            text="We’re not taking any waste types right now. New ones will show up here as soon as they’re added." />;
    }

    return (
        // 1 / 2 columns of cards, then full-width rows on xl
        <div className="grid grid-cols-1 gap-4
            md:grid-cols-2 md:gap-5 xl:grid-cols-1 xl:gap-6">
            {categories.map((category) =>
                <CategoryRow key={category._id} category={category} />
            )}
        </div>
    )
}
