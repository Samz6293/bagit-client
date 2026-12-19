const facts = [
    "Glass can be melted and reused again and again without getting worse.",
    "Making a can from old metal takes far less energy than starting from rock.",
    "Plastic that’s collected and sorted stays out of rivers and drains.",
];

export default function WhySortingMatters() {
    return (
        <section className="section-y bg-band">
            <div className="content-box">
                <h2 className="heading-section text-sun">Why sorting matters</h2>

                {/* facts: 1 column, 3 from md */}
                <ul className="grid grid-cols-1 gap-7 mt-8
                    md:grid-cols-3 md:mt-10 xl:gap-12 xl:mt-12">
                    {facts.map((fact) =>
                        <li key={fact} className="text-xl leading-7.5 text-band-foreground font-semibold
                            xl:text-2xl xl:leading-8.75">
                            {fact}
                        </li>
                    )}
                </ul>
            </div>
        </section>
    )
}
