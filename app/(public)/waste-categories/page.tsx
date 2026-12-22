import type { Metadata } from "next";
import { Suspense } from "react";
import CategoryList from "@/components/categories/CategoryList";
import CategoryListSkeleton from "@/components/categories/CategoryListSkeleton";
import FadeIn from "@/components/shared/FadeIn";
import PageTop from "@/components/shared/PageTop";

export const metadata: Metadata = {
    title: "Categories | Bagit",
};

export default function WasteCategories() {
    return (
        <>
            <PageTop heading="What goes in the bag?" intro="Find your waste type, see examples and check the price per kg." />

            <section className="pt-12 pb-16
                md:pt-16 md:pb-22 xl:pt-22 xl:pb-28">
                <FadeIn>
                    <div className="content-box">
                        <Suspense fallback={<CategoryListSkeleton />}>
                            <CategoryList />
                        </Suspense>
                    </div>
                </FadeIn>
            </section>
        </>
    )
}
