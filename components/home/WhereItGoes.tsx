const materials = [
    {
        name: "Plastic",
        text: "Washed, chopped and melted into pipes, crates and new bottles.",
    },
    {
        name: "Paper",
        text: "Soaked into pulp, then pressed into new paper and boxes.",
    },
    {
        name: "Glass",
        text: "Crushed and melted into new jars, again and again.",
    },
    {
        name: "Metal",
        text: "Melted down into new cans, tools and car parts.",
    },
];

export default function WhereItGoes() {
    return (
        <section className="section-y bg-band">
            <div className="content-box">
                <h2 className="heading-section text-sun">Where it goes</h2>

                {/* rows: stacked on mobile, name left and text right from md */}
                <div className="mt-8
                    md:mt-12">
                    {materials.map((material) =>
                        <div key={material.name} className="flex flex-col gap-1.5 border-t border-band-border py-5.5
                            md:flex-row md:items-center md:gap-10 md:py-6.5">
                            <h3 className="row-name shrink-0 text-band-foreground
                                md:w-47.5 xl:w-80">
                                {material.name}
                            </h3>
                            <p className="hero-intro text-band-muted">{material.text}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
