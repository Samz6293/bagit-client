// one numbered step on a job's page: "1. Set the pickup date"
// isActive: the step to do now gets a 2px foreground line and a little more room; the others keep the card's thin line
// note: a step that can't be done yet shows only its title and this line ("This opens once the date is set.")
export default function JobStep({ title, isActive = false, note, children }: { title: string, isActive?: boolean, note?: string, children?: React.ReactNode }) {
    return (
        <section className={`flex flex-col bg-background p-6 rounded-card-sm
            ${isActive ? "gap-4.5 border-2 border-foreground" : "gap-3 border-line"}`}>
            <h2 className="step-title">{title}</h2>
            {note && <p className="text-lg leading-6.5 font-medium text-muted-foreground">{note}</p>}
            {children}
        </section>
    )
}
