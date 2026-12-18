import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import WhatWeTake from "@/components/home/WhatWeTake";
import WhatWillItCost from "@/components/home/WhatWillItCost";
import WhereItGoes from "@/components/home/WhereItGoes";
import WhyBagit from "@/components/home/WhyBagit";

export default function Home() {
    return (
        <>
            <Hero />
            <WhatWeTake />
            <HowItWorks />
            <WhatWillItCost />
            <WhyBagit />
            <WhereItGoes />
        </>
    )
}
