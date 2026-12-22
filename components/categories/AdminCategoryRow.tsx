import ActiveTag from "@/components/dashboard/ActiveTag";
import { formatPrice } from "@/lib/price";
import { CategoryWithCount } from "@/types/category";

// one category in the Admin's list; laid out like AreaRow
// mobile: name + what we take, then price and count with the tag on their right, then Edit
// md and up: one row, and the middle wrapper gets md:contents, so its parts become columns of the row itself
export default function AdminCategoryRow({ category, onEdit }: { category: CategoryWithCount, onEdit: () => void }) {
    return (
        <li className="flex flex-col gap-2.5 border-t py-4
            md:flex-row md:items-center md:gap-3.5">
            {/* name + what we take */}
            <div className="flex flex-col gap-0.75 min-w-0
                md:flex-1">
                <p className="text-lg leading-6 font-bold wrap-anywhere">{category.name}</p>
                <p className="row-text text-muted-foreground">{category.examples.join(", ")}</p>
            </div>

            {/* price + count, then the tag */}
            <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2.5
                md:contents">
                <div className="flex flex-col gap-0.75
                    md:w-32 md:shrink-0">
                    <p className="row-text">{formatPrice(category.pricePerKg)} per kg</p>
                    <p className="row-text text-muted-foreground">
                        {category.requestCount === 0 ? "Never used" : `${category.requestCount.toLocaleString("en-US")} ${category.requestCount === 1 ? "request" : "requests"}`}
                    </p>
                </div>
                <div className="flex justify-end
                    md:w-24 md:shrink-0 xl:w-41.5">
                    <ActiveTag isActive={category.isActive} />
                </div>
            </div>

            <button type="button" onClick={onEdit} className="self-start text-base leading-6 font-bold underline cursor-pointer
                md:self-center md:w-12 md:shrink-0 md:text-right xl:w-24">
                Edit
            </button>
        </li>
    )
}
