import { Suspense } from "react";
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
            <Hero />
            <WhatWeTake />
            <HowItWorks />
            <Suspense fallback={<WhatWillItCostSkeleton />}>
                <WhatWillItCost />
            </Suspense>
            <WhyBagit />
            <Suspense fallback={<WhyRecyclingMattersSkeleton />}>
                <WhyRecyclingMatters />
            </Suspense>
            <GoodQuestions />
        </>
    )
}
