const reasons = [
    {
        title: "You ask once",
        text: "We come to your door. You don’t drag anything anywhere.",
    },
    {
        title: "You pay by weight",
        text: "We weigh it first, then show you the price. No made-up fees.",
    },
    {
        title: "You see where it went",
        text: "Every pickup ends with a note of what was recycled and what wasn’t.",
    },
];

// no top padding: the section above has the same background, so its bottom padding is the gap
export default function WhyBagit() {
    return (
        <section className="pb-18
            md:pb-22 xl:pb-28">
            <div className="content-box">
                <h2 className="heading-section">Why Bagit</h2>

                {/* reasons: 1 column, 3 from md */}
                <div className="grid grid-cols-1 gap-8 mt-8
                    md:grid-cols-3 md:gap-7 md:mt-12 xl:gap-12">
                    {reasons.map((reason) =>
                        <div key={reason.title} className="flex flex-col gap-3">
                            <h3 className="text-3xl leading-8.25
                                xl:text-4xl xl:leading-9.5">
                                {reason.title}
                            </h3>
                            <p className="text-lg leading-7.25 text-muted-foreground">{reason.text}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
