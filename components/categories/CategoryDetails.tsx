"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatPrice } from "@/lib/price";
import { Category } from "@/types/category";

// the Details button and the dialog it opens
export default function CategoryDetails({ category }: { category: Category }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="self-start text-lg leading-5.5 font-bold underline cursor-pointer
                hover:opacity-70">
                {/* screen readers hear "Details about Glass", so the buttons don't all sound the same */}
                Details<span className="sr-only"> about {category.name}</span>
            </DialogTrigger>

            <DialogContent>
                {/* picture */}
                <div className="flex items-center justify-center h-45 bg-picture">
                    <Image src={category.image} alt="" width={120} height={124} className="object-contain w-30 h-31" />
                </div>

                {/* name, description, examples */}
                <div className="flex flex-col gap-3.5 pt-6.5 px-5 pb-2
                    md:pt-7 md:px-8">
                    <DialogTitle className="text-5xl leading-12 font-extrabold tracking-heading wrap-anywhere">
                        {category.name}
                    </DialogTitle>
                    <DialogDescription className="text-lg leading-7">{category.description}</DialogDescription>
                    <p className="text-lg leading-5.5 font-bold">What we take</p>
                    <ul className="list-disc pl-6 text-lg leading-7.5">
                        {category.examples.map((example) =>
                            <li key={example}>{example}</li>
                        )}
                    </ul>
                </div>

                {/* price + button: the button moves to its own line on narrow phones */}
                <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-4 pt-3.5 px-5 pb-6.5
                    md:px-8 md:pb-7.5">
                    <p className="flex items-center gap-1.5
                        md:gap-2">
                        <span className="price-details">{formatPrice(category.pricePerKg)}</span>
                        <span className="text-lg font-semibold text-muted-foreground">per kg</span>
                    </p>
                    {/* closes first, so the dialog isn't still open if the visitor comes back */}
                    <Link href="/dashboard/request-pickup" onClick={() => setOpen(false)} className={buttonVariants()}>
                        Request Pickup
                    </Link>
                </div>
            </DialogContent>
        </Dialog>
    )
}
