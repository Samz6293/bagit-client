import { Suspense } from "react";
import CategoryCards from "@/components/home/CategoryCards";
import CategoryCardsSkeleton from "@/components/home/CategoryCardsSkeleton";

export default function WhatWeTake() {
    return (
        <section className="section-y">
            <div className="content-box">
                <h2 className="heading-section">What we take</h2>

                <div className="mt-8
                    md:mt-11">
                    <Suspense fallback={<CategoryCardsSkeleton />}>
                        <CategoryCards />
                    </Suspense>
                </div>
            </div>
        </section>
    )
}
