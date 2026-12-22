// the five chart colours from globals.css, written out in full: Tailwind only makes classes it finds whole in the code
const colours = {
    1: { ring: "stroke-chart-1", dot: "bg-chart-1" },
    2: { ring: "stroke-chart-2", dot: "bg-chart-2" },
    3: { ring: "stroke-chart-3", dot: "bg-chart-3" },
    4: { ring: "stroke-chart-4", dot: "bg-chart-4" },
    5: { ring: "stroke-chart-5", dot: "bg-chart-5" },
};

// a ring split into coloured parts, a big number in the middle, and a legend with every part's value
// parts: in a fixed order, so each colour always means the same thing; colour is 1 to 5, one of the chart colours above
// note: a quiet line under the legend ("210 kg is still waiting to be sorted.")
// isNarrow: the card is a third of the row at xl (the Operator's overview), so the legend goes back under the ring there
// className: the parent decides the width
export default function RingChart({ title, total, unit, parts, note, isNarrow = false, className }: { title: string, total: string, unit: string, parts: { label: string, value: number, shown: string, colour: keyof typeof colours }[], note?: string, isNarrow?: boolean, className?: string }) {
    const sum = parts.reduce((all, part) => all + part.value, 0);
    // a circle of radius 15.9 is 100 long around, so each part's length is its percent
    const radius = 15.9155;
    // 0.6 of each part is left empty: the gap between neighbours, in the card's colour
    const gap = parts.filter((part) => part.value > 0).length > 1 ? 0.6 : 0;

    // each part's length in percent, and where it starts: the lengths before it added up
    const lengths = parts.map((part) => sum === 0 ? 0 : (part.value / sum) * 100);
    const arcs = parts.map((part, index) => ({
        ...part,
        length: lengths[index],
        start: lengths.slice(0, index).reduce((all, length) => all + length, 0),
    }));

    return (
        <section className={`flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm ${className}`}>
            <h2 className="step-title">{title}</h2>

            <div className={`flex flex-col items-center gap-6
                ${isNarrow && "xl:flex-col"}
                sm:flex-row`}>
                {/* the ring; -rotate-90 starts the first part at the top instead of on the right */}
                <div className="relative shrink-0 size-44">
                    {/* the ring's outside edge is 15.9 + half the 5 stroke = 18.4 from the centre, so the box reaches 1 past 0 and 36 on each side, or the edge is cut off */}
                    <svg viewBox="-1 -1 38 38" className="size-full -rotate-90" role="img" aria-label={parts.map((part) => `${part.label} ${part.shown}`).join(", ")}>
                        {/* the empty ring, seen when there's nothing yet */}
                        <circle cx="18" cy="18" r={radius} fill="none" strokeWidth="5" className="stroke-muted" />
                        {arcs.map((arc) => arc.length > 0 &&
                            // strokeDasharray draws "length, then empty for the rest"; strokeDashoffset moves it to its start
                            <circle key={arc.label} cx="18" cy="18" r={radius} fill="none" strokeWidth="5"
                                strokeDasharray={`${Math.max(arc.length - gap, 0.1)} ${100 - Math.max(arc.length - gap, 0.1)}`} strokeDashoffset={-arc.start}
                                className={colours[arc.colour].ring}>
                                <title>{`${arc.label}: ${arc.shown}`}</title>
                            </circle>
                        )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="popup-title">{total}</span>
                        <span className="text-sm font-medium text-muted-foreground">{unit}</span>
                    </div>
                </div>

                {/* the legend: a dot of each colour, its name and its value */}
                <div className="flex flex-col gap-2 w-full min-w-0">
                    {parts.map((part) =>
                        <div key={part.label} className="flex items-center gap-2.5">
                            <span className={`shrink-0 size-2.5 rounded-full ${colours[part.colour].dot}`} />
                            <span className="flex-1 min-w-0 text-base font-medium wrap-anywhere">{part.label}</span>
                            <span className="shrink-0 text-base font-bold">{part.shown}</span>
                        </div>
                    )}
                    {note && <p className="mt-1 text-base text-muted-foreground">{note}</p>}
                </div>
            </div>
        </section>
    )
}
