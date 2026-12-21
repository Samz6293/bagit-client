// one numbered step of Request Pickup: the number in a circle, the title, then the step's fields 20 below
export default function StepCard({ number, title, children }: { number: number, title: string, children: React.ReactNode }) {
    return (
        <section className="flex flex-col gap-5 bg-background border-line p-6 rounded-card-sm">
            {/* number + title */}
            <div className="flex items-center gap-3.5">
                <span aria-hidden="true" className="flex shrink-0 items-center justify-center size-9.5 bg-primary text-primary-foreground rounded-full text-lg leading-5.5 font-bold">
                    {number}
                </span>
                <h2 className="step-title">{title}</h2>
            </div>

            {children}
        </section>
    )
}
