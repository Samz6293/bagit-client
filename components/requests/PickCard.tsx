import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { formatPrice } from "@/lib/price";
import { Category } from "@/types/category";

// one kind of waste in step 1; pressing it picks it, pressing again takes it out
export default function PickCard({ category, isPicked, onClick }: { category: Category, isPicked: boolean, onClick: () => void }) {
    return (
        // aria-pressed tells screen readers it's a toggle, and whether it's on
        <button type="button" aria-pressed={isPicked} onClick={onClick} className={`relative flex flex-col bg-card rounded-pick text-left overflow-hidden cursor-pointer
            ${!isPicked && "hover:opacity-80"}`}>
            {/* picture: the Admin's image on the light picture colour */}
            <div className="flex items-center justify-center h-34 bg-picture px-2">
                <Image src={category.image} alt="" width={120} height={124} className="object-contain w-full max-w-30 h-31" />
            </div>

            {/* name + price */}
            <div className="flex flex-col gap-0.5 pt-3 px-3.5 pb-3.5">
                <span className="text-lg leading-6 font-bold wrap-anywhere">{category.name}</span>
                <span className="leading-5.5 text-muted-foreground">{formatPrice(category.pricePerKg)} per kg</span>
            </div>

            {/* picked: a line drawn over the card and a tick; on top of the picture, so the picture doesn't shrink when it's picked */}
            {isPicked &&
                <>
                    <span aria-hidden="true" className="absolute inset-0 border-3 border-foreground rounded-pick" />
                    <span aria-hidden="true" className="absolute top-3 right-2.5 flex items-center justify-center size-7 bg-foreground text-background rounded-full">
                        <CheckIcon className="size-4" strokeWidth={3} />
                    </span>
                </>
            }
        </button>
    )
}
