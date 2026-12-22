import type { Metadata } from "next";
import { Suspense } from "react";
import PickupIncludes from "@/components/services/PickupIncludes";
import ServiceCards from "@/components/services/ServiceCards";
import ServiceCardsSkeleton from "@/components/services/ServiceCardsSkeleton";
import ServicesBanner from "@/components/services/ServicesBanner";
import Banner from "@/components/shared/Banner";
import FadeIn from "@/components/shared/FadeIn";
import PageTop from "@/components/shared/PageTop";

export const metadata: Metadata = {
    title: "Services | Bagit",
};

export default function Services() {
    return (
        <>
            <PageTop heading="What we do for you" intro="Pick what you need gone. We collect it, weigh it and sort it." />

            <section className="pt-12 pb-16
                md:pt-16 md:pb-21 xl:pt-22 xl:pb-26">
                <FadeIn>
                    <div className="content-box">
                        <Suspense fallback={<ServiceCardsSkeleton />}>
                            <ServiceCards />
                        </Suspense>
                    </div>
                </FadeIn>
            </section>

            <FadeIn><PickupIncludes /></FadeIn>
            {/* the fallback is the banner itself, so the footer doesn't jump on a normal visit */}
            <FadeIn>
                <Suspense fallback={<Banner />}>
                    <ServicesBanner />
                </Suspense>
            </FadeIn>
        </>
    )
}
