const included = [
    {
        title: "A visit to your door",
        text: "On the day and time you agreed.",
    },
    {
        title: "Honest weighing",
        text: "Each type is weighed, and you pay for that weight.",
    },
    {
        title: "Proper sorting",
        text: "What can be recycled is split from what can’t.",
    },
    {
        title: "A recycling report",
        text: "See how much was recycled, in your dashboard.",
    },
];

export default function PickupIncludes() {
    return (
        <section className="section-y bg-card">
            <div className="content-box">
                <h2 className="heading-section">Every pickup includes</h2>

                {/* list: 1 column, 2 from md, 4 on xl */}
                <div className="grid grid-cols-1 gap-7 mt-8
                    md:grid-cols-2 md:gap-x-10 md:gap-y-9 md:mt-10 xl:grid-cols-4 xl:mt-12">
                    {included.map((item) =>
                        <div key={item.title} className="flex flex-col gap-2.5">
                            <h3 className="text-3xl leading-8.25">{item.title}</h3>
                            <p className="text-lg leading-7 text-muted-foreground">{item.text}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
