import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import HeroBag from "@/components/shared/HeroBag";

// heights and the bag's top are the design's numbers minus the navbar (76 / 84 / 92),
// because the navbar sits above this section in the layout
export default function Hero() {
    return (
        <section className="bg-hero overflow-hidden">
            <div className="content-box relative flex flex-col gap-5 pt-7
                md:gap-6 md:min-h-164 md:pt-12 xl:gap-7 xl:min-h-162 xl:pt-18">
                {/* headline + intro */}
                {/* &nbsp; keeps "take it." together, so narrow phones never leave "it." alone on a line */}
                <h1 className="heading-hero">
                    Bag it. <span className="block">We’ll take&nbsp;it.</span>
                </h1>
                <p className="hero-intro
                    md:max-w-100 xl:max-w-125">
                    Tell us what you’ve got and pick a day. We come to your door, and what can be recycled gets recycled.
                </p>

                {/* buttons: stacked below xl, one row on xl */}
                <div className="flex flex-col items-start gap-3
                    xl:flex-row xl:gap-3.5">
                    <Link href="/dashboard/request-pickup" className={buttonVariants()}>
                        Request Waste Pickup
                    </Link>
                    <Link href="/services" className={buttonVariants({ variant: "outline" })}>
                        Explore Services
                    </Link>
                </div>

                {/* bag: items-start keeps its full height, so the section cuts it off instead of shrinking it */}
                <div className="flex items-start justify-center h-75 mt-4
                    md:absolute md:top-63 md:-right-17 md:h-auto md:mt-0 xl:top-33.5 xl:-right-20">
                    <HeroBag className="shrink-0 w-87.5
                        md:w-107.5 xl:w-145" />
                </div>
            </div>
        </section>
    )
}
