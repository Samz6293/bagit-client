// a column for each of the last six months, with its number on top and the month below
// labels: the numbers as they are shown ("$540"), one per month; hint: how a hovered bar reads ("176 requests in Dec")
// className: the parent decides the width (Waste each month spans both columns)
export default function MonthBars({ title, months, values, labels, hint, className }: { title: string, months: string[], values: number[], labels: string[], hint: (index: number) => string, className?: string }) {
    // the tallest bar fills the space; Math.max with 1 so six zeros don't divide by 0
    const highest = Math.max(1, ...values);
    // "2026-12" → "Dec"; the 15th, so no time zone can push it into another month; en-US, because en-GB writes "Sept"
    const monthNames = months.map((month) => new Date(`${month}-15`).toLocaleDateString("en-US", { month: "short" }));

    return (
        <section className={`flex flex-col gap-5 bg-background border-line pt-6 px-6 pb-5.5 rounded-card-sm ${className}`}>
            <h2 className="step-title">{title}</h2>

            {/* role="img" + aria-label: a screen reader hears every month and number at once instead of loose numbers */}
            <div role="img" aria-label={values.map((value, index) => hint(index)).join(", ")}
                className="flex items-end gap-2 h-50
                    md:gap-3">
                {values.map((value, index) =>
                    // title: the browser's own tooltip when the mouse is on a bar
                    <div key={months[index]} title={hint(index)} className="flex flex-col items-center justify-end flex-1 gap-2 h-full min-w-0">
                        <span className="text-base font-bold whitespace-nowrap">{labels[index]}</span>
                        {/* the bar: its height is worked out from the data, so it is the one inline style; a class can't hold a number known only now
                            at least 4 high, so a month with very little still shows a mark; a month with nothing shows none; rounded-t-lg is the design's 10 */}
                        <div style={{ height: value === 0 ? 0 : `max(4px, ${(value / highest) * 70}%)` }} className="w-full bg-primary rounded-t-lg" />
                        <span className="text-base font-medium text-muted-foreground">{monthNames[index]}</span>
                    </div>
                )}
            </div>
        </section>
    )
}
