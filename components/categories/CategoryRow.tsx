import Image from "next/image";
import Link from "next/link";
import CategoryDetails from "@/components/categories/CategoryDetails";
import { buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/price";
import { Category } from "@/types/category";

// a tall card on mobile and md, a full-width row on xl
export default function CategoryRow({ category }: { category: Category }) {
    return (
        <div className="flex flex-col bg-card rounded-card overflow-hidden
            xl:flex-row xl:min-h-60">
            {/* picture: the Admin's uploaded image, centred */}
            <div className="flex items-center justify-center h-45 bg-picture
                xl:w-60 xl:h-auto">
                <Image src={category.image} alt={category.name} width={120} height={124} className="object-contain w-30 h-31" />
            </div>

            {/* name, description, examples: flex-1 keeps the prices of two cards side by side in line */}
            <div className="flex flex-1 flex-col gap-3 pt-6.5 px-6 pb-2
                xl:py-9 xl:pl-9">
                <h2 className="category-name">{category.name}</h2>
                <p className="text-lg leading-7.25 text-muted-foreground">{category.description}</p>
                <p className="text-lg leading-6.75 font-semibold">
                    For example: {category.examples.join(", ").toLowerCase()}.
                </p>
                <CategoryDetails category={category} />
            </div>

            {/* price + button */}
            <div className="flex flex-col items-start justify-center gap-4 pt-3 px-6 pb-7
                xl:gap-4.5 xl:w-65 xl:py-9 xl:pl-3 xl:pr-9">
                <p className="flex items-center gap-2">
                    <span className="price-kg">{formatPrice(category.pricePerKg)}</span>
                    <span className="text-lg font-semibold text-muted-foreground">per kg</span>
                </p>
                <Link href="/dashboard/request-pickup" className={buttonVariants()}>
                    Request Pickup
                </Link>
            </div>
        </div>
    )
}
