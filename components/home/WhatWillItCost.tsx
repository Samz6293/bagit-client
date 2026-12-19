import CostCalculator from "@/components/home/CostCalculator";
import { getActiveCategories } from "@/lib/api/categories";

// no bottom padding: the section below has the same background, so its top padding is the gap
export default async function WhatWillItCost() {
    const categories = await getActiveCategories();

    // nothing to calculate without a category
    if (!categories || categories.length === 0) return null;

    return (
        <section className="pt-18
            md:pt-22 xl:pt-28">
            <div className="content-box flex flex-col gap-8
                md:gap-10 xl:flex-row xl:items-center xl:justify-between">
                {/* heading + text */}
                <div className="flex flex-col gap-5.5
                    xl:w-125">
                    <h2 className="heading-section">What will it cost?</h2>
                    <p className="text-xl leading-7.75 text-muted-foreground">
                        Pick a type and guess the weight. This is only an estimate. You pay the real price after we weigh it.
                    </p>
                </div>

                <CostCalculator className="xl:w-145" categories={categories} />
            </div>
        </section>
    )
}
