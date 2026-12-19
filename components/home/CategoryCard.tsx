import Image from "next/image";
import Link from "next/link";
import { Category } from "@/types/category";

export default function CategoryCard({ category }: { category: Category }) {
    return (
        <div className="flex flex-col bg-card rounded-card-sm overflow-hidden">
            {/* picture: the Admin's uploaded image, centred */}
            <div className="flex items-center justify-center h-47.5 bg-picture">
                <Image src={category.image} alt={category.name} width={120} height={124} className="object-contain w-30 h-31" />
            </div>

            {/* name, examples, link */}
            <div className="flex flex-1 flex-col items-start gap-2 pt-5.5 px-6 pb-6.5">
                <h3 className="text-3xl leading-7">{category.name}</h3>
                {/* the items are the short description here; the Categories page shows the full one */}
                <p className="card-text text-muted-foreground
                    first-letter:uppercase">
                    {category.examples.join(", ").toLowerCase()}.
                </p>
                <Link href="/waste-categories" className="card-text leading-5 font-bold underline
                    hover:opacity-70">
                    Learn More
                </Link>
            </div>
        </div>
    )
}
