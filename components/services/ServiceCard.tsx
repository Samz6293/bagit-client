import Image from "next/image";
import Link from "next/link";
import { Category } from "@/types/category";

// joins a list the way people write it: "a, b and c"; en-GB leaves out the comma before "and"
const listFormat = new Intl.ListFormat("en-GB");

// picture on top on mobile, on the left from md
export default function ServiceCard({ category }: { category: Category }) {
    return (
        <div className="flex flex-col bg-card rounded-card overflow-hidden
            md:flex-row md:min-h-60">
            {/* picture: the Admin's uploaded image, centred */}
            <div className="flex shrink-0 items-center justify-center h-45 bg-picture
                md:w-47.5 md:h-auto">
                <Image src={category.image} alt={category.name} width={120} height={124} className="object-contain w-30 h-31" />
            </div>

            {/* name, text, link */}
            <div className="flex flex-1 flex-col items-start justify-center gap-2.5 py-7.5 px-7">
                <h2 className="text-3xl leading-8.5 font-heading font-bold tracking-title">{category.name} collection</h2>
                {/* becomes is optional, so the text can end after the examples */}
                <p className="text-lg leading-6.75 text-muted-foreground">
                    We take {listFormat.format(category.examples).toLowerCase()}. {category.becomes}
                </p>
                <Link href="/dashboard/request-pickup" className="text-lg leading-5.5 font-bold underline
                    hover:opacity-70">
                    Request Pickup
                </Link>
            </div>
        </div>
    )
}
