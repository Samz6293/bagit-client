import GoodQuestions from "@/components/home/GoodQuestions";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhatWeTake from "@/components/home/WhatWeTake";
import WhatWillItCost from "@/components/home/WhatWillItCost";
import WhyBagit from "@/components/home/WhyBagit";
import WhyRecyclingMatters from "@/components/home/WhyRecyclingMatters";

export default function Home() {
    return (
        <>
            <Hero />
            <WhatWeTake />
            <HowItWorks />
            <WhatWillItCost />
            <WhyBagit />
            <WhyRecyclingMatters />
            <GoodQuestions />
        </>
    )
}
