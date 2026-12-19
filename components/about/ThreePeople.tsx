const people = [
    {
        title: "You",
        text: "Bag your waste, ask for a pickup and choose a day that suits you.",
    },
    {
        title: "Our office",
        text: "Checks every request, sets the prices and sends the right person.",
    },
    {
        title: "Your operator",
        text: "Comes to your door, weighs the waste and sorts it afterwards.",
    },
];

export default function ThreePeople() {
    return (
        <section className="section-y bg-card">
            <div className="content-box">
                <h2 className="heading-section">Three people, one pickup</h2>

                {/* people: 1 column, 3 from md */}
                <div className="grid grid-cols-1 gap-7 mt-8
                    md:grid-cols-3 md:mt-10 xl:gap-12 xl:mt-12">
                    {people.map((person) =>
                        <div key={person.title} className="flex flex-col gap-3">
                            <h3 className="text-4xl leading-9.5
                                md:text-3xl md:leading-8.25 xl:text-4xl xl:leading-9.5">
                                {person.title}
                            </h3>
                            <p className="text-lg leading-7.25 text-muted-foreground">{person.text}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
