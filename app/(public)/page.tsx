import { Suspense } from "react";
import FadeIn from "@/components/shared/FadeIn";
import GoodQuestions from "@/components/home/GoodQuestions";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhatWeTake from "@/components/home/WhatWeTake";
import WhatWillItCost from "@/components/home/WhatWillItCost";
import WhatWillItCostSkeleton from "@/components/home/WhatWillItCostSkeleton";
import WhyBagit from "@/components/home/WhyBagit";
import WhyRecyclingMatters from "@/components/home/WhyRecyclingMatters";
import WhyRecyclingMattersSkeleton from "@/components/home/WhyRecyclingMattersSkeleton";

export default function Home() {
    return (
        <>
            {/* the hero shows at once; every section below it fades in as it scrolls into view */}
            <Hero />
            <FadeIn><WhatWeTake /></FadeIn>
            <FadeIn><HowItWorks /></FadeIn>
            <FadeIn>
                <Suspense fallback={<WhatWillItCostSkeleton />}>
                    <WhatWillItCost />
                </Suspense>
            </FadeIn>
            <FadeIn><WhyBagit /></FadeIn>
            <FadeIn>
                <Suspense fallback={<WhyRecyclingMattersSkeleton />}>
                    <WhyRecyclingMatters />
                </Suspense>
            </FadeIn>
            <FadeIn><GoodQuestions /></FadeIn>
        </>
    )
}
