import { getActiveCategories } from "@/lib/api/categories";

// TODO: wrap in <Suspense> with a skeleton when the real fetch replaces the mock
export default async function WhyRecyclingMatters() {
    // only categories that have both sentences, so no row is ever half empty
    const categories = (await getActiveCategories()).filter((category) => category.becomes && category.impact);

    if (categories.length === 0) return null;

    return (
        <section className="section-y bg-card">
            <div className="content-box">
                {/* heading + intro */}
                <div className="flex flex-col gap-5.5">
                    <h2 className="heading-section">Why recycling matters</h2>
                    <p className="hero-intro text-muted-foreground
                        md:max-w-140 xl:max-w-160">
                        What you recycle stays out of landfill, and less new material has to be dug up, cut down or made.
                    </p>
                </div>

                {/* rows: stacked on mobile, name left and text right from md */}
                <div className="mt-8
                    md:mt-12">
                    {categories.map((category) =>
                        <div key={category._id} className="flex flex-col gap-1.5 border-t py-5.5
                            md:flex-row md:items-center md:gap-10 md:py-6.5">
                            <h3 className="row-name shrink-0 text-primary
                                md:w-47.5 xl:w-80">
                                {category.name}
                            </h3>
                            <p className="hero-intro text-muted-foreground">
                                {category.becomes} <span className="block">{category.impact}</span>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
